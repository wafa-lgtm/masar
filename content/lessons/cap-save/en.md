---
title: Saving
summary: Keep everything for tomorrow, and survive broken data.
minutes: 10
---
For a few dozen habits, a database would be too much. The whole list becomes one JSON text in `shared_preferences`.

```json
[{"id":"7","name":"Walk","done":["2026-12-23","2026-12-24"]}]
```

## Two small classes

- `TextStore` can read and write one text. It knows nothing about habits.
- `HabitRepository` turns habits into text and back. It does not know where the text goes.

In this page, the text goes into memory. On your computer, you write a second `TextStore`, and nothing else changes:

```bash
flutter pub add shared_preferences
```

```dart
class PreferencesStore implements TextStore {
  final _prefs = SharedPreferencesAsync();

  @override
  Future<String?> read() => _prefs.getString('habits');

  @override
  Future<void> write(String text) => _prefs.setString('habits', text);
}
```

## Expect the worst

The very first time there is no text. And one day the text may be damaged, because the phone ran out of power while writing. Neither may stop the app from starting.

@exercise repo

## Load before the first picture

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final list = HabitList(HabitRepository(PreferencesStore()));
  await list.open();
  runApp(HabitsApp(list: list));
}
```

`ensureInitialized` is needed when you use plugins before `runApp`. Without it you get `Binding has not yet been initialized`.

`HabitList` now saves after every change. One private method does it for all:

```dart
void _changed() {
  notifyListeners();
  _repository.save(_habits);
}
```

The screen changes at once and does not wait for the storage. For a small text this is fine. When saving goes to a server, it can fail, and the screen must be able to say so.
