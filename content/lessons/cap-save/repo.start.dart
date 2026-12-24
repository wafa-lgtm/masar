import 'dart:convert';

class HabitRepository {
  HabitRepository(this._store);

  final TextStore _store;

  Future<void> save(List<Habit> habits) async {}

  Future<List<Habit>> load() async {
    final text = await _store.read();
    return [
      for (final item in jsonDecode(text!) as List<dynamic>)
        Habit.fromJson(item as Map<String, dynamic>),
    ];
  }
}

Future<void> main() async {
  final store = MemoryStore();
  final repository = HabitRepository(store);

  await repository.save([
    const Habit(id: '1', name: 'Walk', done: {'2026-12-24'}),
  ]);
  print('Stored: ${store.text}');

  final habits = await repository.load();
  print('Loaded: ${habits.length} habits');
}

abstract interface class TextStore {
  Future<String?> read();
  Future<void> write(String text);
}

class MemoryStore implements TextStore {
  String? text;

  @override
  Future<String?> read() async => text;

  @override
  Future<void> write(String text) async => this.text = text;
}

String dayKey(DateTime day) => day.toIso8601String().substring(0, 10);

class Habit {
  const Habit({required this.id, required this.name, this.done = const {}});

  final String id;
  final String name;
  final Set<String> done;

  Map<String, dynamic> toJson() => {};

  factory Habit.fromJson(Map<String, dynamic> json) => const Habit(id: '', name: '');
}
