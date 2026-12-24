// Runs the checks of an exercise inside the page and reports each result.
import 'dart:async';
import 'dart:convert';

const _mark = '\u0001';

/// Each check returns `true`, or a message that says what went wrong.
Future<void> check(List<FutureOr<Object?> Function()> checks) async {
  for (final (i, body) in checks.indexed) {
    Object? result;
    try {
      result = await Future.sync(body).timeout(const Duration(seconds: 8));
    } on TimeoutException {
      result = 'took too long';
    } catch (e) {
      result = '$e';
    }
    final ok = result == true;
    Zone.root.print('$_mark${jsonEncode({'k': 'check', 'i': i, 'ok': ok, 'd': ok || result == false ? '' : '$result'})}');
  }
  Zone.root.print('$_mark${jsonEncode({'k': 'done'})}');
}

/// `true` when [actual] equals [expected], also inside lists, sets and maps; otherwise a message.
Object same(Object? actual, Object? expected) =>
    _equal(actual, expected) ? true : 'expected ${_show(expected)}, got ${_show(actual)}';

/// `true` when [ok]; otherwise [message].
Object want(bool ok, String message) => ok ? true : message;

String _show(Object? v) => switch (v) {
      String() => "'$v'",
      List() => '[${v.map(_show).join(', ')}]',
      Set() => '{${v.map(_show).join(', ')}}',
      Map() => '{${v.entries.map((e) => '${_show(e.key)}: ${_show(e.value)}').join(', ')}}',
      _ => '$v',
    };

bool _equal(Object? a, Object? b) {
  if (a is List && b is List) return a.length == b.length && a.indexed.every((e) => _equal(e.$2, b[e.$1]));
  if (a is Set && b is Set) return a.length == b.length && a.containsAll(b);
  if (a is Map && b is Map) return a.length == b.length && a.keys.every((k) => b.containsKey(k) && _equal(a[k], b[k]));
  if (a is double && b is num) return (a - b).abs() < 1e-6;
  return a == b;
}

/// Runs the learner's `main` and returns the lines it printed.
Future<List<String>> output(Function main) async {
  final lines = <String>[];
  await runZoned(
    () async => main is Function(List<String>) ? main(<String>[]) : main(),
    zoneSpecification: ZoneSpecification(print: (_, _, _, line) => lines.addAll(line.split('\n'))),
  );
  return lines;
}

/// `true` when [body] throws, optionally a [T].
bool throws<T extends Object>(Object? Function() body) {
  try {
    body();
    return false;
  } on T {
    return true;
  } catch (_) {
    return false;
  }
}
