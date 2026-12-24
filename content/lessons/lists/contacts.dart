import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Contacts()));

class Contacts extends StatelessWidget {
  const Contacts({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('10,000 contacts')),
      body: ListView.builder(
        itemCount: 10000,
        itemBuilder: (context, i) {
          print('Building row $i'); // Scroll and watch the console.
          return ListTile(
            leading: CircleAvatar(child: Text('${i % 100}')),
            title: Text('Person number $i'),
            subtitle: Text('+000 555 ${i.toString().padLeft(4, '0')}'),
            onTap: () => print('Tapped $i'),
          );
        },
      ),
    );
  }
}
