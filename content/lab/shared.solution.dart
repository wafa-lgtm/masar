class Cart {
  Cart(this.items);
  final List<String> items;

  void add(String item) => items.add(item);

  Cart copy() => Cart([...items]);
}

void main() {
  final omar = Cart(['Tea', 'Bread']);
  final sara = omar.copy()..add('Honey');
  print('Omar: ${omar.items}');
  print('Sara: ${sara.items}');
}
