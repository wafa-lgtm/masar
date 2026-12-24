import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: OrderPage()));

class OrderPage extends StatefulWidget {
  const OrderPage({super.key});

  @override
  State<OrderPage> createState() => _OrderPageState();
}

class _OrderPageState extends State<OrderPage> {
  String _size = 'none';

  Future<void> _choose() async {
    final size = await Navigator.push<String>(
      context,
      MaterialPageRoute(builder: (context) => const SizePage()),
    );
    if (size == null || !mounted) return;
    setState(() => _size = size);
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
            ListTile(
              title: Text(size),
              onTap: () => Navigator.pop(context, size),
            ),
        ],
      ),
    );
  }
}
