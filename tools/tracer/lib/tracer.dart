import 'package:analyzer/dart/analysis/utilities.dart';
import 'package:analyzer/dart/ast/ast.dart';
import 'package:analyzer/dart/ast/token.dart';
import 'package:analyzer/dart/ast/visitor.dart';
import 'package:analyzer/source/line_info.dart';

export 'runtime.dart';

/// Returns [source] rewritten to report its steps through `trace_runtime.dart`.
///
/// Works on the syntax tree only: the program must already compile. Only reads
/// variables that are certain to be assigned, so the result compiles as well.
String instrument(String source) {
  final result = parseString(content: source, throwIfDiagnostics: false);
  final visitor = _Tracer(source, result.lineInfo);
  result.unit.accept(visitor);

  final directives = result.unit.directives;
  final importAt = directives.isEmpty ? result.unit.offset : directives.last.end;
  visitor.insert(importAt, "\nimport 'trace_runtime.dart' as \$t;\n");
  for (final d in result.unit.declarations) {
    if (d is FunctionDeclaration && d.name.lexeme == 'main') {
      final body = d.functionExpression.body;
      if (body is BlockFunctionBody) {
        visitor.insert(body.block.leftBracket.end, ' \$t.fieldsOf = \$fields;', first: true);
      }
    }
  }
  return visitor.apply() + _fieldReader(result.unit);
}

/// Returns [source] with a check in every loop, so an endless loop ends with an
/// error message instead of freezing the page. Keeps every line where it was.
String guard(String source) {
  final unit = parseString(content: source, throwIfDiagnostics: false).unit;
  final visitor = _LoopGuard();
  unit.accept(visitor);
  if (visitor.edits.isEmpty) return source;
  final at = unit.directives.isEmpty ? unit.offset : unit.directives.last.end;
  final edits = [(at, "import 'guard.dart' as \$g;"), ...visitor.edits]..sort((a, b) => a.$1.compareTo(b.$1));
  final out = StringBuffer();
  var done = 0;
  for (final (offset, text) in edits) {
    out
      ..write(source.substring(done, offset))
      ..write(text);
    done = offset;
  }
  return '$out${source.substring(done)}';
}

class _LoopGuard extends RecursiveAstVisitor<void> {
  final edits = <(int, String)>[];

  void _loop(Statement body) {
    if (body is Block) {
      edits.add((body.leftBracket.end, r' $g.tick();'));
    } else {
      edits.add((body.offset, r'{ $g.tick(); '));
    }
    body.accept(this);
    if (body is! Block) edits.add((body.end, '}'));
  }

  @override
  void visitWhileStatement(WhileStatement node) {
    node.condition.accept(this);
    _loop(node.body);
  }

  @override
  void visitDoStatement(DoStatement node) {
    _loop(node.body);
    node.condition.accept(this);
  }

  @override
  void visitForStatement(ForStatement node) {
    node.forLoopParts.accept(this);
    _loop(node.body);
  }
}

/// A function that lists the fields of every class the program declares, so the
/// debugger can show objects as more than "Instance of 'Dog'".
String _fieldReader(CompilationUnit unit) {
  final classes = {
    for (final d in unit.declarations.whereType<ClassDeclaration>()) d.namePart.typeName.lexeme: d,
  };
  List<String> fields(ClassDeclaration c, [int guard = 0]) {
    final parent = c.extendsClause?.superclass.name.lexeme;
    final body = c.body;
    return {
      if (parent != null && classes[parent] != null && guard < 10) ...fields(classes[parent]!, guard + 1),
      if (body is BlockClassBody)
        for (final m in body.members.whereType<FieldDeclaration>())
          if (!m.isStatic && m.fields.lateKeyword == null)
            for (final v in m.fields.variables) v.name.lexeme,
    }.toList();
  }

  int depth(ClassDeclaration c, [int n = 0]) {
    final parent = classes[c.extendsClause?.superclass.name.lexeme];
    return parent == null || n > 10 ? n : depth(parent, n + 1);
  }

  final ordered = classes.values.toList()..sort((a, b) => depth(b).compareTo(depth(a)));
  final out = StringBuffer('\nMap<String, Object?>? \$fields(Object o) {\n');
  for (final c in ordered) {
    final names = fields(c);
    if (names.isEmpty) continue;
    out.writeln('  if (o is ${c.namePart.typeName.lexeme}) return {${names.map((n) => "r'$n': o.$n").join(', ')}};');
  }
  out.writeln('  return null;\n}');
  return out.toString();
}

class _Insertion {
  _Insertion(this.offset, this.text, this.order);
  final int offset;
  final String text;
  final int order;
}

class _Tracer extends RecursiveAstVisitor<void> {
  _Tracer(this.source, this.lines);
  final String source;
  final LineInfo lines;
  final _insertions = <_Insertion>[];
  final _scopes = <List<String>>[];
  String? _frame; // Name of the variable that holds the current call's frame.
  int _frames = 0;

  void insert(int offset, String text, {bool first = false}) =>
      _insertions.add(_Insertion(offset, text, first ? -1 : _insertions.length));

  String apply() {
    _insertions.sort((a, b) => a.offset != b.offset ? a.offset - b.offset : a.order - b.order);
    final out = StringBuffer();
    var at = 0;
    for (final i in _insertions) {
      out
        ..write(source.substring(at, i.offset))
        ..write(i.text);
      at = i.offset;
    }
    out.write(source.substring(at));
    return out.toString();
  }

  int _line(int offset) => lines.getLocation(offset).lineNumber;

  String _step(int offset) {
    final names = <String>{for (final s in _scopes) ...s};
    final vars = names.map((n) => "r'$n': $n").join(', ');
    return ' $_frame.t(${_line(offset)}, {$vars}); ';
  }

  // ---- calls -------------------------------------------------------------

  void _function(String name, FormalParameterList? params, FunctionBody body, {bool hasThis = false}) {
    final outerFrame = _frame;
    final outerScopes = [..._scopes];
    if (body is! BlockFunctionBody && body is! ExpressionFunctionBody) return;
    _scopes.add([
      if (hasThis) 'this',
      for (final p in params?.parameters ?? const <FormalParameter>[])
        if (p.name case final n? when n.lexeme != '_') n.lexeme,
    ]);
    if (body is BlockFunctionBody) {
      _frame = '\$f${_frames++}';
      insert(body.block.leftBracket.end, " final $_frame = \$t.Frame(r'$name'); try { ");
      body.block.accept(this);
      insert(body.block.rightBracket.offset, ' } catch (\$e) { $_frame.err(\$e); rethrow; } finally { $_frame.out(); } ');
    } else {
      _frame = null;
      body.accept(this);
    }
    _frame = outerFrame;
    _scopes
      ..clear()
      ..addAll(outerScopes);
  }

  @override
  void visitFunctionDeclaration(FunctionDeclaration node) {
    final f = node.functionExpression;
    _function(node.name.lexeme, f.parameters, f.body);
  }

  @override
  void visitFunctionExpression(FunctionExpression node) => _function('(closure)', node.parameters, node.body);

  @override
  void visitMethodDeclaration(MethodDeclaration node) {
    final owner = node.thisOrAncestorOfType<ClassDeclaration>()?.namePart.typeName.lexeme;
    _function(owner == null ? node.name.lexeme : '$owner.${node.name.lexeme}', node.parameters, node.body,
        hasThis: !node.isStatic && owner != null);
  }

  @override
  void visitConstructorDeclaration(ConstructorDeclaration node) {
    if (node.constKeyword != null || node.factoryKeyword != null) return;
    final owner = node.thisOrAncestorOfType<ClassDeclaration>()?.namePart.typeName.lexeme ?? '';
    _function('$owner()', node.parameters, node.body, hasThis: true);
  }

  // ---- statements ----------------------------------------------------------

  @override
  void visitBlock(Block node) {
    _scopes.add([]);
    node.statements.forEach(_statement);
    _scopes.removeLast();
  }

  void _statement(Statement s) {
    if (_frame == null) {
      s.accept(this);
      return;
    }
    if (s is! Block && s is! FunctionDeclarationStatement && s is! EmptyStatement) {
      // A label must stay attached to its loop.
      insert(s.offset, _step(s is LabeledStatement ? s.statement.offset : s.offset));
    }
    s.accept(this);
    _declare(s);
  }

  /// Adds what [s] declares, or assigns for the first time, to the innermost scope.
  void _declare(Statement s) {
    final scope = _scopes.last;
    void add(Token name) {
      if (name.lexeme != '_') scope.add(name.lexeme);
    }

    if (s is VariableDeclarationStatement && s.variables.lateKeyword == null) {
      for (final v in s.variables.variables) {
        if (v.initializer != null || s.variables.type?.question != null) add(v.name);
      }
    } else if (s is PatternVariableDeclarationStatement) {
      _patternNames(s.declaration.pattern).forEach(add);
    } else if (s is ExpressionStatement) {
      final e = s.expression;
      if (e is AssignmentExpression && e.operator.type == TokenType.EQ && e.leftHandSide is SimpleIdentifier) {
        final name = (e.leftHandSide as SimpleIdentifier).token;
        if (_unassigned(s, name.lexeme)) add(name);
      }
    }
  }

  /// Whether [name] is a local that an earlier statement of the same block declared without a value.
  bool _unassigned(Statement s, String name) {
    final block = s.parent;
    if (block is! Block) return false;
    return block.statements.takeWhile((x) => x != s).whereType<VariableDeclarationStatement>().any((d) =>
        d.variables.lateKeyword == null && d.variables.variables.any((v) => v.name.lexeme == name && v.initializer == null));
  }

  Iterable<Token> _patternNames(AstNode pattern) {
    final names = <Token>[];
    pattern.accept(_PatternNames(names));
    return names;
  }

  /// Visits a loop or branch body, with [names] in scope and a step at [headerOffset] when it is a loop.
  void _body(Statement body, {Iterable<Token> names = const [], int? headerOffset}) {
    if (_frame == null) {
      body.accept(this);
      return;
    }
    _scopes.add([for (final n in names) if (n.lexeme != '_') n.lexeme]);
    final head = headerOffset == null ? '' : _step(headerOffset);
    if (body is Block) {
      insert(body.leftBracket.end, head);
      body.accept(this);
    } else {
      insert(body.offset, '{$head');
      _statement(body);
      insert(body.end, '}');
    }
    _scopes.removeLast();
  }

  @override
  void visitIfStatement(IfStatement node) {
    node.expression.accept(this);
    final pattern = node.caseClause?.guardedPattern.pattern;
    _body(node.thenStatement, names: pattern == null ? const [] : _patternNames(pattern));
    final other = node.elseStatement;
    if (other is IfStatement) {
      other.accept(this); // Keep `else if` flat.
    } else if (other != null) {
      _body(other);
    }
  }

  @override
  void visitWhileStatement(WhileStatement node) {
    node.condition.accept(this);
    _body(node.body, headerOffset: node.offset);
  }

  @override
  void visitDoStatement(DoStatement node) {
    _body(node.body);
    node.condition.accept(this);
  }

  @override
  void visitForStatement(ForStatement node) {
    final parts = node.forLoopParts;
    parts.accept(this);
    final names = switch (parts) {
      ForPartsWithDeclarations() => [
          for (final v in parts.variables.variables)
            if (v.initializer != null) v.name,
        ],
      ForEachPartsWithDeclaration() => [parts.loopVariable.name],
      ForEachPartsWithPattern() => _patternNames(parts.pattern),
      _ => const <Token>[],
    };
    _body(node.body, names: names, headerOffset: node.offset);
  }

  @override
  void visitSwitchStatement(SwitchStatement node) {
    node.expression.accept(this);
    for (final m in node.members) {
      _scopes.add([
        if (m is SwitchPatternCase)
          for (final n in _patternNames(m.guardedPattern.pattern)) n.lexeme,
      ]);
      m.statements.forEach(_statement);
      _scopes.removeLast();
    }
  }

  @override
  void visitTryStatement(TryStatement node) {
    node.body.accept(this);
    for (final c in node.catchClauses) {
      _scopes.add([
        for (final p in [c.exceptionParameter, c.stackTraceParameter])
          if (p != null && p.name.lexeme != '_' && p == c.exceptionParameter) p.name.lexeme,
      ]);
      c.body.accept(this);
      _scopes.removeLast();
    }
    node.finallyBlock?.accept(this);
  }

  @override
  void visitReturnStatement(ReturnStatement node) {
    final e = node.expression;
    if (e != null && _frame != null) {
      insert(e.offset, '$_frame.r(');
      e.accept(this);
      insert(e.end, ')');
    } else {
      super.visitReturnStatement(node);
    }
  }
}

class _PatternNames extends RecursiveAstVisitor<void> {
  _PatternNames(this.names);
  final List<Token> names;
  @override
  void visitDeclaredVariablePattern(DeclaredVariablePattern node) {
    if (node.name.lexeme != '_') names.add(node.name);
    super.visitDeclaredVariablePattern(node);
  }
}
