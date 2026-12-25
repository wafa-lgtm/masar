import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.Product.fromJson({'name': 'Tea', 'price': 12.5}).price, 12.5),
  () => same(user.Product.fromJson({'name': 'Rice', 'price': 12}).price, 12),
  () => same(user.Product.fromJson({'name': 'Dates'}).price, null),
]);
