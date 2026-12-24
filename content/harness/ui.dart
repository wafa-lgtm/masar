// Drives a running Flutter app the way a finger would, for the checks of UI exercises.
import 'dart:async';

import 'package:flutter/gestures.dart';
import 'package:flutter/widgets.dart';

import 'check.dart';
export 'check.dart';

final errors = <String>[];
int _pointer = 100;

/// Starts [app], waits for the first frame, then runs the checks.
Future<void> checkApp(Function app, List<FutureOr<Object?> Function()> checks) async {
  WidgetsFlutterBinding.ensureInitialized();
  FlutterError.onError = (d) => errors.add(d.exceptionAsString().split('\n').first);
  await app();
  await pump(700);
  await check(checks);
}

/// Lets the app work and draw for a while.
Future<void> pump([int ms = 450]) async {
  await Future<void>.delayed(Duration(milliseconds: ms));
  WidgetsBinding.instance.scheduleFrame();
  await WidgetsBinding.instance.endOfFrame.timeout(const Duration(seconds: 1), onTimeout: () {});
}

/// `true` when nothing overflowed or threw so far.
Object noErrors() => errors.isEmpty ? true : errors.first;

/// Every element on screen, parents first.
List<Element> elements() {
  final found = <Element>[];
  void visit(Element e) {
    found.add(e);
    e.debugVisitOnstageChildren(visit);
  }
  final root = WidgetsBinding.instance.rootElement;
  if (root != null) visit(root);
  return found;
}

Iterable<T> widgets<T extends Widget>() => elements().map((e) => e.widget).whereType<T>();
int count<T extends Widget>() => widgets<T>().length;
bool has<T extends Widget>() => widgets<T>().isNotEmpty;

/// The number of [A] widgets that sit somewhere below a [B].
int countInside<A extends Widget, B extends Widget>() =>
    elements().where((e) => e.widget is A && e.findAncestorWidgetOfExactType<B>() != null).length;

/// All text on screen, one entry per text widget.
List<String> texts() => [
      for (final w in widgets<Widget>())
        if (w is RichText) w.text.toPlainText(includePlaceholders: false) else if (w is EditableText) w.controller.text,
    ];
bool hasText(String text) => texts().any((t) => t.contains(text));
Object seesText(String text) => hasText(text) ? true : "'$text' is not on the screen";

Element? _find(Object target) {
  for (final e in elements()) {
    final w = e.widget;
    final hit = switch (target) {
      String s => w is Text && (w.data ?? w.textSpan?.toPlainText() ?? '') == s,
      IconData i => w is Icon && w.icon == i,
      Key k => w.key == k,
      Type t => w.runtimeType == t || '${w.runtimeType}'.split('<').first == '$t'.split('<').first,
      _ => false,
    };
    if (hit) return e;
  }
  return null;
}

Offset? center(Object target) {
  final box = _find(target)?.findRenderObject();
  return box is RenderBox && box.hasSize ? box.localToGlobal(box.size.center(Offset.zero)) : null;
}

Rect? rectOf(Object target) {
  final box = _find(target)?.findRenderObject();
  return box is RenderBox && box.hasSize ? box.localToGlobal(Offset.zero) & box.size : null;
}

/// Taps a text, an icon, a key or a widget type. Returns false when it is not there.
Future<bool> tap(Object target, {int wait = 450}) async {
  final e = _find(target);
  final at = center(target);
  if (e == null || at == null) return false;
  final view = View.of(e).viewId;
  final p = _pointer++;
  final binding = GestureBinding.instance;
  binding.handlePointerEvent(PointerDownEvent(pointer: p, position: at, viewId: view));
  await Future<void>.delayed(const Duration(milliseconds: 60));
  binding.handlePointerEvent(PointerUpEvent(pointer: p, position: at, viewId: view));
  await pump(wait);
  return true;
}

/// Types [text] into the text field number [field].
Future<bool> type(String text, {int field = 0}) async {
  final fields = [
    for (final e in elements())
      if (e is StatefulElement && e.state is EditableTextState) e.state as EditableTextState,
  ];
  if (field >= fields.length) return false;
  fields[field].requestKeyboard();
  await pump(100);
  fields[field].userUpdateTextEditingValue(
    TextEditingValue(text: text, selection: TextSelection.collapsed(offset: text.length)),
    SelectionChangedCause.keyboard,
  );
  await pump(200);
  return true;
}
