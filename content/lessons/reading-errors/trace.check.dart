import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.report('Old shop', []), 'Old shop has no prices yet'),
  () => same(user.report('Bakery', [4.5, 3.2, 9.9]), 'Bakery starts at 3.2'),
  () {
    final prices = [4.5, 3.2, 9.9];
    user.cheapest(prices);
    return same(prices, [4.5, 3.2, 9.9]);
  },
]);
