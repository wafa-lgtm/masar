import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Guests()));

class Guests extends StatefulWidget {
  const Guests({super.key});

  @override
  State<Guests> createState() => _GuestsState();
}

class _GuestsState extends State<Guests> {
  final names = ['Adam', 'Bilal', 'Dina'];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Guests'),
        actions: [
          TextButton(
            onPressed: () => setState(() => names.removeAt(0)),
            child: const Text('Remove first'),
          ),
        ],
      ),
      body: ListView(
        children: [for (final name in names) GuestRow(key: ValueKey(name), name: name)],
      ),
    );
  }
}

class GuestRow extends StatefulWidget {
  const GuestRow({super.key, required this.name});

  final String name;

  @override
  State<GuestRow> createState() => _GuestRowState();
}

class _GuestRowState extends State<GuestRow> {
  bool arrived = false;

  @override
  Widget build(BuildContext context) {
    return CheckboxListTile(
      title: Text(widget.name),
      value: arrived,
      onChanged: (v) => setState(() => arrived = v ?? false),
    );
  }
}
