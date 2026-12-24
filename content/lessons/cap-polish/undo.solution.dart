import 'dart:convert';

import 'package:material_ui/material_ui.dart';

Future<void> main() async {
  final store = MemoryStore()
    ..text = '[{"id":"a","name":"Read","done":[]},{"id":"b","name":"Walk","done":[]},{"id":"c","name":"Sleep early","done":[]}]';
  final list = HabitList(HabitRepository(store));
  await list.open();
  runApp(HabitsApp(list: list));
}

class HabitsApp extends StatelessWidget {
  const HabitsApp({super.key, required this.list});

  final HabitList list;

  ThemeData _theme(Brightness brightness) => ThemeData(
    colorScheme: ColorScheme.fromSeed(seedColor: Colors.green, brightness: brightness),
  );

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Habits',
      theme: _theme(Brightness.light),
      darkTheme: _theme(Brightness.dark),
      home: HabitsScreen(list: list),
    );
  }
}

class HabitsScreen extends StatelessWidget {
  const HabitsScreen({super.key, required this.list});

  final HabitList list;

  Future<void> _add(BuildContext context) async {
    final name = await showDialog<String>(
      context: context,
      builder: (context) => const NameDialog(),
    );
    if (name != null) list.add(name);
  }

  void _delete(BuildContext context, Habit habit) {
    final position = list.remove(habit.id);
    ScaffoldMessenger.of(context)
      ..clearSnackBars()
      ..showSnackBar(
        SnackBar(
          content: Text('Deleted “${habit.name}”'),
          action: SnackBarAction(
            label: 'Undo',
            onPressed: () => list.insert(position, habit),
          ),
        ),
      );
  }

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: list,
      builder: (context, child) {
        final today = DateTime.now();
        final habits = list.habits;
        final done = habits.where((h) => h.isDone(today)).length;
        return Scaffold(
          appBar: AppBar(
            title: const Text('Today'),
            bottom: habits.isEmpty
                ? null
                : PreferredSize(
                    preferredSize: const Size.fromHeight(4),
                    child: LinearProgressIndicator(value: done / habits.length),
                  ),
          ),
          body: habits.isEmpty
              ? const EmptyView()
              : Center(
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 640),
                    child: ListView(
                      padding: const EdgeInsets.only(bottom: 88),
                      children: [
                        for (final habit in habits)
                          HabitRow(
                            key: ValueKey(habit.id),
                            habit: habit,
                            today: today,
                            onToggle: () => list.toggle(habit.id, today),
                            onDelete: () => _delete(context, habit),
                          ),
                      ],
                    ),
                  ),
                ),
          floatingActionButton: FloatingActionButton(
            tooltip: 'New habit',
            onPressed: () => _add(context),
            child: const Icon(Icons.add),
          ),
        );
      },
    );
  }
}

class EmptyView extends StatelessWidget {
  const EmptyView({super.key});

  @override
  Widget build(BuildContext context) {
    return const Center(
      child: Padding(
        padding: EdgeInsets.all(32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          spacing: 12,
          children: [
            Icon(Icons.eco_outlined, size: 64),
            Text('No habits yet. Press + and start small.', textAlign: TextAlign.center),
          ],
        ),
      ),
    );
  }
}

class HabitRow extends StatelessWidget {
  const HabitRow({
    super.key,
    required this.habit,
    required this.today,
    required this.onToggle,
    required this.onDelete,
  });

  final Habit habit;
  final DateTime today;
  final VoidCallback onToggle;
  final VoidCallback onDelete;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final done = habit.isDone(today);
    final streak = habit.streak(today);
    return AnimatedContainer(
      duration: const Duration(milliseconds: 250),
      margin: const EdgeInsetsDirectional.fromSTEB(16, 12, 16, 0),
      decoration: BoxDecoration(
        color: done ? colors.primaryContainer : colors.surfaceContainerHighest,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Material(
        type: MaterialType.transparency,
        child: ListTile(
          onTap: onToggle,
          leading: Icon(done ? Icons.check_circle : Icons.circle_outlined),
          title: Text(habit.name),
          subtitle: Text(streak == 0 ? 'Start today' : 'Streak: $streak'),
          trailing: IconButton(
            tooltip: 'Delete',
            onPressed: onDelete,
            icon: const Icon(Icons.delete_outline),
          ),
        ),
      ),
    );
  }
}

class NameDialog extends StatefulWidget {
  const NameDialog({super.key});

  @override
  State<NameDialog> createState() => _NameDialogState();
}

class _NameDialogState extends State<NameDialog> {
  final _name = TextEditingController();

  @override
  void dispose() {
    _name.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      title: const Text('New habit'),
      content: TextField(
        controller: _name,
        autofocus: true,
        decoration: const InputDecoration(hintText: 'For example: drink water'),
        onSubmitted: (text) => Navigator.pop(context, text),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('Cancel'),
        ),
        FilledButton(
          onPressed: () => Navigator.pop(context, _name.text),
          child: const Text('Add'),
        ),
      ],
    );
  }
}

class HabitList extends ChangeNotifier {
  HabitList(this._repository);

  final HabitRepository _repository;
  List<Habit> _habits = [];
  List<Habit> get habits => List.unmodifiable(_habits);

  Future<void> open() async {
    _habits = await _repository.load();
    notifyListeners();
  }

  void add(String name) {
    final text = name.trim();
    if (text.isEmpty) return;
    _habits.add(Habit(id: '${DateTime.now().microsecondsSinceEpoch}', name: text));
    _changed();
  }

  void toggle(String id, DateTime day) {
    final i = _habits.indexWhere((h) => h.id == id);
    if (i < 0) return;
    _habits[i] = _habits[i].toggled(day);
    _changed();
  }

  /// Removes it and returns where it was.
  int remove(String id) {
    final i = _habits.indexWhere((h) => h.id == id);
    if (i >= 0) {
      _habits.removeAt(i);
      _changed();
    }
    return i;
  }

  void insert(int position, Habit habit) {
    _habits.insert(position.clamp(0, _habits.length), habit);
    _changed();
  }

  void _changed() {
    notifyListeners();
    _repository.save(_habits);
  }
}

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
