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

class PriceTag extends StatelessWidget {
  const PriceTag({super.key, required this.label, required this.price});

  final String label;
  final double price;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(label),
        const SizedBox(width: 12),
        Text('\$${price.toStringAsFixed(2)}'),
      ],
    );
  }
}
