import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: OrderPage()));

class OrderPage extends StatefulWidget {
  const OrderPage({super.key});

  @override
  State<OrderPage> createState() => _OrderPageState();
}

class _OrderPageState extends State<OrderPage> {
  String _size = 'none';

  void _choose() {
    // Open SizePage and wait for the answer.
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Order')),
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('Size: $_size'),
            FilledButton(onPressed: _choose, child: const Text('Choose a size')),
          ],
        ),
      ),
    );
  }
}

class SizePage extends StatelessWidget {
  const SizePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Sizes')),
      body: ListView(
        children: [
          for (final size in ['Small', 'Large'])
            ListTile(title: Text(size), onTap: () {}),
        ],
      ),
    );
  }
}
