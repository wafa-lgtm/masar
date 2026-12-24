import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Lamp()));

class Lamp extends StatefulWidget {
  const Lamp({super.key});

  @override
  State<Lamp> createState() => _LampState();
}

class _LampState extends State<Lamp> {
  bool _on = false;

  void _toggle() {
    setState(() => _on = !_on);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: _on ? Colors.yellow.shade200 : Colors.blueGrey.shade900,
      body: Center(
        child: IconButton(
          iconSize: 120,
          color: _on ? Colors.orange : Colors.blueGrey,
          onPressed: _toggle,
          icon: Icon(_on ? Icons.lightbulb : Icons.lightbulb_outline),
        ),
      ),
    );
  }
}
