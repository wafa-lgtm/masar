import 'package:material_ui/material_ui.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      home: Scaffold(
        body: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text('I am learning Flutter'),
              Icon(Icons.rocket_launch),
              Text('Day 1'),
            ],
          ),
        ),
      ),
    );
  }
}
