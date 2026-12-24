import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.withdraw(100, '30'), 'Left: 70'),
  () => same(user.withdraw(100, 'thirty'), 'Please enter a number'),
  () {
    try {
      return 'Returned ${user.withdraw(50, '80')} instead of throwing';
    } on user.NotEnoughMoney catch (e) {
      return same(e.missing, 30);
    }
  },
]);
