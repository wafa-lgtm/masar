import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.StudyTimer(minutes: 25).left, 25),
  () => same((user.StudyTimer(minutes: 3)..tick()).left, 2),
  () {
    final t = user.StudyTimer(minutes: 2);
    if (t.isDone) return 'isDone is true at the start';
    for (var i = 0; i < 5; i++) t.tick();
    return same([t.left, t.isDone], [0, true]);
  },
  () {
    final a = user.StudyTimer(minutes: 5), b = user.StudyTimer(minutes: 5);
    a.tick();
    return same([a.left, b.left], [4, 5]);
  },
]);
