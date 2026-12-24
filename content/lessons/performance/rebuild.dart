import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Page()));

class Page extends StatefulWidget {
  const Page({super.key});

  @override
  State<Page> createState() => _PageState();
}

class _PageState extends State<Page> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    print('Page is built');
    return Scaffold(
      appBar: AppBar(title: const Text('Rebuilds')),
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          spacing: 12,
          children: [
            Heavy(),
            const Quiet(),
            FilledButton(
              onPressed: () => setState(() => count++),
              child: Text('Pressed $count times'),
            ),
          ],
        ),
      ),
    );
  }
}

class Heavy extends StatelessWidget {
  Heavy({super.key});

  final DateTime created = DateTime.now(); // So it cannot be const.

  @override
  Widget build(BuildContext context) {
    print('  Heavy is built');
    return const Text('I am rebuilt each time');
  }
}

class Quiet extends StatelessWidget {
  const Quiet({super.key});

  @override
  Widget build(BuildContext context) {
    print('  Quiet is built');
    return const Text('I am const, and built once');
  }
}
