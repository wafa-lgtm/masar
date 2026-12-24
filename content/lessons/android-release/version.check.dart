import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.nextVersion('1.4.2+17', 'patch'), '1.4.3+18'),
  () => same(user.nextVersion('1.4.2+17', 'minor'), '1.5.0+18'),
  () => same(user.nextVersion('1.4.2+17', 'major'), '2.0.0+18'),
  () => same(user.nextVersion('0.9.19+99', 'patch'), '0.9.20+100'),
]);
