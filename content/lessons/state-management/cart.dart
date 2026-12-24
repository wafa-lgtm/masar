import 'package:material_ui/material_ui.dart';

void main() => runApp(MaterialApp(home: Shop(cart: Cart())));

class Cart extends ChangeNotifier {
  final List<String> _items = [];

  int get count => _items.length;

  void add(String item) {
    _items.add(item);
    notifyListeners();
  }
}

class Shop extends StatelessWidget {
  const Shop({super.key, required this.cart});

  final Cart cart;

  @override
  Widget build(BuildContext context) {
    print('Shop is built'); // Only once.
    return Scaffold(
      appBar: AppBar(
        title: const Text('Shop'),
        actions: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: ListenableBuilder(
              listenable: cart,
              builder: (context, child) => Text('Cart: ${cart.count}'),
            ),
          ),
        ],
      ),
      body: ListView(
        children: [
          for (final name in ['Tea', 'Dates', 'Honey'])
            ListTile(
              title: Text(name),
              trailing: IconButton(
                icon: const Icon(Icons.add),
                onPressed: () => cart.add(name),
              ),
            ),
        ],
      ),
    );
  }
}
