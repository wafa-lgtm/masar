import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Scaffold(body: Filling())));

class Filling extends StatefulWidget {
  const Filling({super.key});

  @override
  State<Filling> createState() => _FillingState();
}

class _FillingState extends State<Filling> {
  double width = 60;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Center(
          child: Container(width: width, height: 24, color: Colors.green),
        ),
        const SizedBox(height: 24),
        FilledButton(
          onPressed: () => setState(() => width += 60),
          child: const Text('Add'),
        ),
      ],
    );
  }
}
