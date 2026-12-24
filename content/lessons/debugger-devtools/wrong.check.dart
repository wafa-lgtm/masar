import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same([user.longestStreak([true, true, true, false, true]), user.longestStreak([true, true, false, true])], [3, 2]),
  () => same(user.longestStreak([true, false, true, true, true]), 3),
  () => same([user.longestStreak([]), user.longestStreak([false, false])], [0, 0]),
]);
