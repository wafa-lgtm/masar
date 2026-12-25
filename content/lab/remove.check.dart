import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () {
    final fridge = [user.Food('A', 0), user.Food('B', 0), user.Food('C', 3), user.Food('D', -1)];
    user.dropExpired(fridge);
    return same([for (final f in fridge) f.name], ['C']);
  },
  () {
    final fridge = [user.Food('A', 1), user.Food('B', 0)];
    final other = fridge;
    user.dropExpired(fridge);
    return want(other.length == 1, 'The other part of the app still sees ${other.length} items');
  },
]);
