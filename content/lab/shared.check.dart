import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.Cart(['Tea', 'Bread']).copy().items, ['Tea', 'Bread']),
  () {
    final a = user.Cart(['Tea']);
    a.copy().add('Honey');
    return same(a.items, ['Tea']);
  },
  () {
    final a = user.Cart(['Tea']);
    final b = a.copy();
    a.add('Milk');
    return same(b.items, ['Tea']);
  },
]);
