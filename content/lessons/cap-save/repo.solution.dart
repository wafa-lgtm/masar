import 'dart:convert';

class HabitRepository {
  HabitRepository(this._store);

  final TextStore _store;

  Future<void> save(List<Habit> habits) =>
      _store.write(jsonEncode([for (final h in habits) h.toJson()]));

  Future<List<Habit>> load() async {
    final text = await _store.read();
    if (text == null) return [];
    try {
      return [
        for (final item in jsonDecode(text) as List<dynamic>)
          Habit.fromJson(item as Map<String, dynamic>),
      ];
    } on FormatException {
      return [];
    }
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

DateTime dayBefore(DateTime day) => DateTime(day.year, day.month, day.day - 1);

class Habit {
  const Habit({required this.id, required this.name, this.done = const {}});

  final String id;
  final String name;

  /// The days on which it was done, such as '2026-12-24'.
  final Set<String> done;

  bool isDone(DateTime day) => done.contains(dayKey(day));

  Habit toggled(DateTime day) {
    final key = dayKey(day);
    return Habit(
      id: id,
      name: name,
      done: isDone(day) ? ({...done}..remove(key)) : {...done, key},
    );
  }

  /// Days in a row up to today. A day that is not over yet breaks nothing.
  int streak(DateTime today) {
    var day = isDone(today) ? today : dayBefore(today);
    var count = 0;
    while (isDone(day)) {
      count++;
      day = dayBefore(day);
    }
    return count;
  }

  Map<String, dynamic> toJson() => {'id': id, 'name': name, 'done': [...done]};

  factory Habit.fromJson(Map<String, dynamic> json) => Habit(
    id: json['id'] as String,
    name: json['name'] as String,
    done: {...(json['done'] as List<dynamic>).cast<String>()},
  );
}
