import 'package:material_ui/material_ui.dart';

void main() => runApp(
  const MaterialApp(
    home: Scaffold(
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            PriceTag(label: 'Tea', price: 2.5),
            PriceTag(label: 'Cake', price: 4),
          ],
        ),
      ),
    ),
  ),
);

// Write PriceTag here.
