enum Coffee {
  small('Small', 2.5),
  medium('Medium', 3.0),
  large('Large', 3.75);

  const Coffee(this.label, this.price);
  final String label;
  final double price;

  bool get isBig => this == Coffee.large;
}

void main() {
  for (final c in Coffee.values) {
    print('${c.label}: ${c.price}');
  }
  Coffee order = .large;
  print('${order.name} is big: ${order.isBig}');
}
