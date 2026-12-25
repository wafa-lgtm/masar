import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => want(user.Place(2, 3) == user.Place(2, 3), 'Place(2, 3) == Place(2, 3) is false'),
  () => want(user.Place(2, 3) != user.Place(3, 2) && user.Place(0, 0) != Object(), 'Place(2, 3) == Place(3, 2) is true'),
  () {
    final set = {for (var i = 0; i < 5; i++) user.Place(2, 3)};
    return want(set.length == 1 && set.contains(user.Place(2, 3)), 'After adding the same place five times, the set has ${set.length} entries');
  },
]);
