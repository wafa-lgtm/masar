import 'package:material_ui/material_ui.dart';

void main() => runApp(
  MaterialApp(
    theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.green)),
    home: HabitsScreen(
      list: HabitList([
        const Habit(id: 'a', name: 'Read 10 pages'),
        const Habit(id: 'b', name: 'Walk'),
      ]),
    ),
  ),
);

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

  @override
  Widget build(BuildContext context) {
    final today = DateTime.now();
    return Scaffold(
      appBar: AppBar(title: const Text('Today')),
      body: ListenableBuilder(
        listenable: list,
        builder: (context, child) => ListView(
          children: [
            for (final habit in list.habits)
              CheckboxListTile(
                key: ValueKey(habit.id),
                title: Text(habit.name),
                subtitle: Text('Streak: ${habit.streak(today)}'),
                value: habit.isDone(today),
                onChanged: (_) => list.toggle(habit.id, today),
              ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => _add(context),
        child: const Icon(Icons.add),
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

// ---- From the last lesson. ----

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
}

class HabitList extends ChangeNotifier {
  HabitList([List<Habit> habits = const []]) : _habits = [...habits];

  final List<Habit> _habits;
  List<Habit> get habits => List.unmodifiable(_habits);

  void add(String name) {
    final text = name.trim();
    if (text.isEmpty) return;
    _habits.add(Habit(id: '${DateTime.now().microsecondsSinceEpoch}', name: text));
    notifyListeners();
  }

  void toggle(String id, DateTime day) {
    final i = _habits.indexWhere((h) => h.id == id);
    if (i < 0) return;
    _habits[i] = _habits[i].toggled(day);
    notifyListeners();
  }
}
