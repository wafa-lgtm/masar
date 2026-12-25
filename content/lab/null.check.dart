import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.badge(const user.Person('Lina', nickname: 'lulu')), 'L'),
  () => same(user.badge(const user.Person('Sami')), 'S'),
  () => same(user.badge(const user.Person('Rana', nickname: '')), 'R'),
]);
