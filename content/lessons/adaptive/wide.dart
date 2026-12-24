import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Mail()));

class Mail extends StatelessWidget {
  const Mail({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Mail')),
      body: LayoutBuilder(
        builder: (context, constraints) {
          final list = ListView(
            children: [
              for (var i = 1; i <= 8; i++)
                ListTile(title: Text('Message $i'), subtitle: const Text('Tap to read')),
            ],
          );
          if (constraints.maxWidth < 500) return list;
          return Row(
            children: [
              SizedBox(width: 220, child: list),
              const VerticalDivider(width: 1),
              const Expanded(child: Center(child: Text('Room for the message'))),
            ],
          );
        },
      ),
    );
  }
}
