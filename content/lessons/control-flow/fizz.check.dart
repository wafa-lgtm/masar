import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.stops(5), ['1', '2', 'Cafe', '4', 'Park']),
  () => same(user.stops(15).last, 'Station'),
  () => same([user.stops(1).length, user.stops(31).length], [1, 31]),
]);
