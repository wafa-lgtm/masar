import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Scaffold(body: SafeArea(child: ProductCard()))));

class ProductCard extends StatelessWidget {
  const ProductCard({super.key});

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  'Handmade olive oil soap with laurel from the old town, set of twelve',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(fontSize: 20),
                ),
              ),
              SizedBox(width: 12),
              Text('24.00', style: TextStyle(fontSize: 20)),
            ],
          ),
          Wrap(
            spacing: 8,
            children: [
              Chip(label: Text('natural')),
              Chip(label: Text('handmade')),
              Chip(label: Text('no perfume')),
              Chip(label: Text('gift')),
              Chip(label: Text('set of twelve')),
              Chip(label: Text('new')),
            ],
          ),
        ],
      ),
    );
  }
}
