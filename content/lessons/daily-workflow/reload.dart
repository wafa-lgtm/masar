import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Demo()));

class Demo extends StatefulWidget {
  const Demo({super.key});

  @override
  State<Demo> createState() => _DemoState();
}

class _DemoState extends State<Demo> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.teal.shade100, // Try Colors.pink.shade100
      body: Center(
        child: FilledButton(
          onPressed: () => setState(() => count++),
          child: Text('Pressed $count times'),
        ),
      ),
    );
  }
}
