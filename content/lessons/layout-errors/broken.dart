// expect: error
import 'package:material_ui/material_ui.dart';

void main() => runApp(
  MaterialApp(
    home: Scaffold(
      appBar: AppBar(title: const Text('Shopping')),
      body: Column(
        children: [
          Row(
            children: [
              const TextField(decoration: InputDecoration(hintText: 'Add an item')),
              IconButton(onPressed: () {}, icon: const Icon(Icons.add)),
            ],
          ),
          ListView(
            children: const [
              ListTile(title: Text('Bread')),
              ListTile(title: Text('Milk')),
            ],
          ),
        ],
      ),
    ),
  ),
);
