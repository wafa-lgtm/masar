import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Scaffold(body: Photos())));

int columnsFor(double width) => (width ~/ 160).clamp(1, 6);

class Photos extends StatelessWidget {
  const Photos({super.key});

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) => GridView.count(
        crossAxisCount: columnsFor(constraints.maxWidth),
        children: [
          for (var i = 0; i < 12; i++)
            Card(child: Center(child: Text('Photo $i'))),
        ],
      ),
    );
  }
}
