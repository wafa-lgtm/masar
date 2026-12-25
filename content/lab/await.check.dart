import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () async {
    final text = await user.greeting();
    return want(text.startsWith('Welcome, Noor ('), 'It says: $text');
  },
  () async {
    final text = await user.greeting();
    return want(text.endsWith('(3 new messages)'), 'It says: $text');
  },
]);
