import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () async => same(await user.loadScreen(), 'Hello Rim, 3 news'),
  () async {
    final watch = Stopwatch()..start();
    await user.loadScreen();
    final ms = watch.elapsedMilliseconds;
    return want(ms < 500, 'It took $ms ms');
  },
]);
