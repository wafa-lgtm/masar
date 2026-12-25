import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.joinNames(['Ali', 'Mona', 'Zaid']), 'Ali, Mona, Zaid'),
  () => same(user.joinNames(['Ali']), 'Ali'),
  () => same(user.joinNames([]), ''),
]);
