import 'package:material_ui/material_ui.dart';

void main() => runApp(
  MaterialApp(
    theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal)),
    home: const TodoPage(),
  ),
);

class Todo {
  Todo(this.text);
  final String text;
  bool done = false;
}

class TodoPage extends StatefulWidget {
  const TodoPage({super.key});

  @override
  State<TodoPage> createState() => _TodoPageState();
}

class _TodoPageState extends State<TodoPage> {
  final _input = TextEditingController();
  final _todos = [Todo('Learn setState'), Todo('Build a list')];

  @override
  void dispose() {
    _input.dispose();
    super.dispose();
  }

  void _add() {
    final text = _input.text.trim();
    if (text.isEmpty) return;
    setState(() {
      _todos.insert(0, Todo(text));
      _input.clear();
    });
  }

  @override
  Widget build(BuildContext context) {
    final left = _todos.where((t) => !t.done).length;
    return Scaffold(
      appBar: AppBar(title: Text('$left to do')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _input,
                    decoration: const InputDecoration(labelText: 'What next?'),
                    onSubmitted: (_) => _add(),
                  ),
                ),
                IconButton(onPressed: _add, icon: const Icon(Icons.add)),
              ],
            ),
          ),
          Expanded(
            child: ListView(
              children: [
                for (final todo in _todos)
                  Dismissible(
                    key: ObjectKey(todo),
                    background: const ColoredBox(color: Colors.redAccent),
                    onDismissed: (_) => setState(() => _todos.remove(todo)),
                    child: CheckboxListTile(
                      title: Text(
                        todo.text,
                        style: todo.done
                            ? const TextStyle(decoration: TextDecoration.lineThrough)
                            : null,
                      ),
                      value: todo.done,
                      onChanged: (v) => setState(() => todo.done = v ?? false),
                    ),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
