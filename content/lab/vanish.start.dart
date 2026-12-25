import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Compose()));

class Compose extends StatefulWidget {
  const Compose({super.key});

  @override
  State<Compose> createState() => _ComposeState();
}

class _ComposeState extends State<Compose> {
  bool urgent = false;

  @override
  Widget build(BuildContext context) {
    final message = TextEditingController();
    return Scaffold(
      appBar: AppBar(title: const Text('New message')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            TextField(
              controller: message,
              decoration: const InputDecoration(labelText: 'Message'),
            ),
            SwitchListTile(
              title: const Text('Urgent'),
              value: urgent,
              onChanged: (v) => setState(() => urgent = v),
            ),
          ],
        ),
      ),
    );
  }
}
