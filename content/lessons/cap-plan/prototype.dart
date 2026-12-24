import 'package:material_ui/material_ui.dart';

// A prototype: fixed data, no logic. It only answers "does it look right?".
void main() => runApp(
  MaterialApp(
    theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.green)),
    home: const HabitsScreen(),
  ),
);

class HabitsScreen extends StatelessWidget {
  const HabitsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Today')),
      body: ListView(
        children: const [
          HabitRow(name: 'Read 10 pages', streak: 4, done: true),
          HabitRow(name: 'Walk', streak: 0, done: false),
          HabitRow(name: 'Learn Flutter', streak: 12, done: true),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {},
        child: const Icon(Icons.add),
      ),
    );
  }
}

class HabitRow extends StatelessWidget {
  const HabitRow({super.key, required this.name, required this.streak, required this.done});

  final String name;
  final int streak;
  final bool done;

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: Icon(done ? Icons.check_circle : Icons.circle_outlined),
      title: Text(name),
      subtitle: Text(streak == 0 ? 'Start today' : '$streak days in a row'),
    );
  }
}
