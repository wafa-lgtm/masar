import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.add('10', '20'), 'Sum: 30'),
  () => same(user.add(' 4', '5 '), 'Sum: 9'),
  () => same(user.add('abc', '7'), 'Sum: 7'),
]);
