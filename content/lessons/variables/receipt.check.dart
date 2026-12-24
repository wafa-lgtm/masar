import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.receipt(3, 2.5), '3 x 2.50 = 7.50'),
  () => same(user.receipt(1, 10), '1 x 10.00 = 10.00'),
  () => same(user.receipt(0, 4.2), '0 x 4.20 = 0.00'),
]);
