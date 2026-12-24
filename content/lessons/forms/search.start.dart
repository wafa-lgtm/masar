import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Cities()));

const cities = ['Amman', 'Cairo', 'Doha', 'Oran', 'Tunis'];

class Cities extends StatefulWidget {
  const Cities({super.key});

  @override
  State<Cities> createState() => _CitiesState();
}

class _CitiesState extends State<Cities> {
  final _text = TextEditingController();

  @override
  void dispose() {
    _text.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    const found = cities;
    return Scaffold(
      appBar: AppBar(
        title: TextField(
          controller: _text,
          decoration: const InputDecoration(hintText: 'Search a city'),
        ),
        actions: [
          IconButton(onPressed: () {}, icon: const Icon(Icons.clear)),
        ],
      ),
      body: ListView(
        children: [for (final c in found) ListTile(title: Text(c))],
      ),
    );
  }
}
