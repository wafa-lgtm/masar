import 'dart:convert';

class KeyValueStore {
  final Map<String, String> _data = {};
  Future<String?> read(String key) async => _data[key];
  Future<void> write(String key, String value) async => _data[key] = value;
}

class Settings {
  const Settings({this.dark = false, this.fontSize = 16});

  final bool dark;
  final int fontSize;

  Future<void> save(KeyValueStore store) async {}

  static Future<Settings> load(KeyValueStore store) async {
    final text = await store.read('settings');
    final json = jsonDecode(text!) as Map<String, dynamic>;
    return const Settings();
  }
}

Future<void> main() async {
  final store = KeyValueStore();
  await const Settings(dark: true, fontSize: 20).save(store);
  final settings = await Settings.load(store);
  print('dark: ${settings.dark}, size: ${settings.fontSize}');
}
