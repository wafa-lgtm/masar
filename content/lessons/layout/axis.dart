import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Scaffold(body: SafeArea(child: Demo()))));

class Demo extends StatelessWidget {
  const Demo({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          height: 180,
          color: Colors.grey.shade300,
          child: const Row(
            mainAxisAlignment: .spaceBetween,
            crossAxisAlignment: .center,
            children: [
              Box(color: Colors.red, size: 50),
              Box(color: Colors.green, size: 80),
              Box(color: Colors.blue, size: 30),
            ],
          ),
        ),
        const Expanded(
          child: Row(
            children: [
              Expanded(flex: 2, child: Box(color: Colors.amber, size: 40)),
              Expanded(flex: 1, child: Box(color: Colors.teal, size: 40)),
            ],
          ),
        ),
      ],
    );
  }
}

class Box extends StatelessWidget {
  const Box({super.key, required this.color, required this.size});

  final Color color;
  final double size;

  @override
  Widget build(BuildContext context) =>
      Container(width: size, height: size, color: color);
}
