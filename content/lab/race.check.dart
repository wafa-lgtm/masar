import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () async {
    final m = user.SearchModel();
    await Future.wait([m.type('t'), m.type('te'), m.type('tea')]);
    return same(m.result, 'Results for "tea"');
  },
  () async {
    final m = user.SearchModel();
    await m.type('ab');
    return same(m.result, 'Results for "ab"');
  },
  () async {
    final m = user.SearchModel();
    final seen = <String>{};
    final old = m.type('ab').then((_) => seen.add(m.result));
    await Future.delayed(const Duration(milliseconds: 5));
    await Future.wait([old, m.type('x')]);
    return want(!seen.contains('Results for "ab"') && m.result == 'Results for "x"', 'Shown on the way: $seen, in the end: ${m.result}');
  },
]);
