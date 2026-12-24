import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.displayName('Mimi', 'Mariam Ali'), 'Mimi'),
  () => same(user.displayName(null, 'Mariam Ali'), 'Mariam Ali'),
  () => same(user.displayName('', 'Mariam Ali'), 'Mariam Ali'),
  () => same([user.displayName(null, null), user.displayName('', null)], ['Guest', 'Guest']),
]);
