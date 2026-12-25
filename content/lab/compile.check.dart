import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () async => same(await output(user.main), ['Hana is 21']),
  () => same(user.describe('Omar', 0), 'Omar was just born'),
]);
