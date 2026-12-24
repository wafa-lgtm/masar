import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.total({'tea': 3.5, 'rice': 12.0}), 15.5),
  () => same([user.total({'x': 1.0}), user.total({})], [1.0, 0.0]),
  () => same(user.cheapNames({'tea': 3.5, 'rice': 12.0, 'bread': 1.25}, 5), ['bread', 'tea']),
  () => same(user.cheapNames({'a': 5.0, 'b': 4.99}, 5), ['b']),
]);
