import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Scaffold(body: Photos())));

int columnsFor(double width) {
  return 7;
}

class Photos extends StatelessWidget {
  const Photos({super.key});

  @override
  Widget build(BuildContext context) {
    return GridView.count(
      crossAxisCount: 7,
      children: [
        for (var i = 0; i < 12; i++)
          Card(child: Center(child: Text('Photo $i'))),
      ],
    );
  }
}
