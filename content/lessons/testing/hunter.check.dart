import 'check.dart';
import 'main.dart' as user;

int Function(int) rule({int child = 6, int adult = 18, int senior = 65, int newborn = 0}) =>
    (age) => age == 0 ? newborn : age < child ? 0 : age < adult ? 5 : age < senior ? 10 : 7;

Object caught(int Function(int) broken) => want(!user.isCorrect(broken), 'Your test accepts this function');

void main() => check([
  () => want(user.isCorrect(rule()), 'Your test refuses the right function'),
  () => caught(rule(child: 5)),
  () => caught(rule(adult: 19)),
  () => caught(rule(senior: 66)),
  () => caught(rule(newborn: 5)),
]);
