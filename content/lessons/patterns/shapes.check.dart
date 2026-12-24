import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.message(user.Packing()), 'Being packed'),
  () => same(user.message(user.OnTheWay(1)), 'You are next'),
  () => same(user.message(user.OnTheWay(3)), '3 stops away'),
  () => same(user.message(user.Delivered('Sara')), 'Given to Sara'),
]);
