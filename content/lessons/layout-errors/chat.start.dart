import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Chat()));

class Chat extends StatelessWidget {
  const Chat({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Salma')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(8),
            child: Expanded(
              child: ListView(
                children: [
                  for (var i = 1; i <= 30; i++) ListTile(title: Text('Message $i')),
                ],
              ),
            ),
          ),
          Row(
            children: [
              const TextField(decoration: InputDecoration(hintText: 'Write…')),
              IconButton(onPressed: () {}, icon: const Icon(Icons.send)),
            ],
          ),
        ],
      ),
    );
  }
}
