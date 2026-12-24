import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Tasks()));

class Task {
  Task(this.name);
  final String name;
  bool done = false;
}

class Tasks extends StatefulWidget {
  const Tasks({super.key});

  @override
  State<Tasks> createState() => _TasksState();
}

class _TasksState extends State<Tasks> {
  final tasks = [Task('Buy bread'), Task('Call Hana'), Task('Read chapter 3')];

  @override
  Widget build(BuildContext context) {
    final left = tasks.where((t) => !t.done).length;
    return Scaffold(
      appBar: AppBar(title: Text('$left left')),
      body: ListView.builder(
        itemCount: tasks.length,
        itemBuilder: (context, i) {
          final task = tasks[i];
          return CheckboxListTile(
            title: Text(task.name),
            value: task.done,
            onChanged: (v) => setState(() => task.done = v ?? false),
          );
        },
      ),
    );
  }
}
