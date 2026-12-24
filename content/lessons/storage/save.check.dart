import 'check.dart';
import 'main.dart' as user;

Future<List<Object>> read(user.KeyValueStore store) async {
  final s = await user.Settings.load(store);
  return [s.dark, s.fontSize];
}

void main() => check([
  () async => same(await read(user.KeyValueStore()), [false, 16]),
  () async {
    final store = user.KeyValueStore();
    await const user.Settings(dark: true, fontSize: 22).save(store);
    return same(await read(store), [true, 22]);
  },
  () async {
    final store = user.KeyValueStore();
    await store.write('settings', '{"dark": tr');
    return same(await read(store), [false, 16]);
  },
]);
