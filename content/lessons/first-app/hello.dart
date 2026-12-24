import 'package:material_ui/material_ui.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: Scaffold(
        backgroundColor: Colors.amber.shade100,
        body: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Text('Hello', style: TextStyle(fontSize: 40)),
              const Text('This runs inside the page.'),
              const SizedBox(height: 16),
              FilledButton(
                onPressed: () => print('You pressed the button'),
                child: const Text('Press me'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
