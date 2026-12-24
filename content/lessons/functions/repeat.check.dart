import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.buildList(3, (i) => 'Row $i'), ['Row 0', 'Row 1', 'Row 2']),
  () => same(user.buildList(3, (i) => 'Row $i', reversed: true), ['Row 2', 'Row 1', 'Row 0']),
  () {
    final calls = <int>[];
    user.buildList(4, (i) { calls.add(i); return ''; });
    return same(calls..sort(), [0, 1, 2, 3]);
  },
]);
