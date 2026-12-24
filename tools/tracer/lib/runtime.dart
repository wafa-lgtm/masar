/// Source of the helper library that instrumented programs import.
const runtimeSource = r'''
import 'dart:convert';

const _mark = '\u0001';
const _maxSteps = 1500;
int _steps = 0;
int _nextFrame = 0;
bool _full = false;
Map<String, Object?>? Function(Object)? fieldsOf;

class TraceLimit implements Exception {
  @override
  String toString() => 'TraceLimit';
}

void _emit(Map<String, Object?> event) => print('$_mark${jsonEncode(event)}');

class Frame {
  Frame(this.name) : id = _nextFrame++ {
    _emit({'k': 'in', 'f': id, 'n': name});
  }
  final String name;
  final int id;

  void t(int line, Map<String, Object?> vars) {
    if (_full || ++_steps > _maxSteps) {
      if (!_full) _emit({'k': 'limit', 'max': _maxSteps});
      _full = true;
      throw TraceLimit();
    }
    _emit({'k': 's', 'f': id, 'l': line, 'v': {for (final e in vars.entries) e.key: _show(e.value, 0)}});
  }

  T r<T>(T value) {
    _emit({'k': 'r', 'f': id, 'v': _show(value, 0)});
    return value;
  }

  void err(Object e) {
    if (e is! TraceLimit) _emit({'k': 'x', 'f': id, 'v': '$e'});
  }

  void out() => _emit({'k': 'out', 'f': id});
}

String _cut(String s) => s.length > 80 ? '${s.substring(0, 80)}…' : s;

/// {t: type, s: text, c: [[key, child], ...]}
Object? _show(Object? v, int depth) {
  if (v == null) return {'t': 'Null', 's': 'null'};
  if (v is String) return {'t': 'String', 's': jsonEncode(_cut(v))};
  if (v is num || v is bool) return {'t': '${v.runtimeType}', 's': '$v'};
  if (v is Function) return {'t': 'Function', 's': 'function'};
  final type = '${v.runtimeType}';
  try {
    if (v is List || v is Set) {
      final it = v as Iterable;
      if (depth > 2) return {'t': type, 's': '${it.length} items'};
      var i = 0;
      return {
        't': type,
        's': '${it.length}',
        'c': [for (final e in it.take(20)) ['${i++}', _show(e, depth + 1)]],
      };
    }
    if (v is Map) {
      if (depth > 2) return {'t': type, 's': '${v.length} entries'};
      return {
        't': type,
        's': '${v.length}',
        'c': [for (final e in v.entries.take(20)) [_cut('${e.key}'), _show(e.value, depth + 1)]],
      };
    }
    if (depth <= 2) {
      final fields = fieldsOf?.call(v);
      if (fields != null) {
        return {'t': type, 's': '', 'c': [for (final e in fields.entries) [e.key, _show(e.value, depth + 1)]]};
      }
    }
    return {'t': type, 's': _cut('$v')};
  } catch (_) {
    return {'t': type, 's': '…'};
  }
}
''';

/// Source of the helper that `guard` calls once per loop round.
const guardSource = r'''
import 'dart:async';

int _rounds = 0;
int _alive = DateTime.now().millisecondsSinceEpoch;
Timer? _timer;

/// Throws when a loop has kept the page busy for four seconds without a pause.
void tick() {
  if (++_rounds & 1023 != 0) return;
  _timer ??= Timer.periodic(const Duration(milliseconds: 200), (_) => _alive = DateTime.now().millisecondsSinceEpoch);
  final now = DateTime.now().millisecondsSinceEpoch;
  if (now - _alive > 4000) {
    _alive = now;
    throw EndlessLoopError();
  }
}

class EndlessLoopError extends Error {
  @override
  String toString() => 'EndlessLoopError: this loop ran for 4 seconds without stopping';
}
''';
