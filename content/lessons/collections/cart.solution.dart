double total(Map<String, double> cart) {
  return cart.values.fold(0.0, (sum, price) => sum + price);
}

List<String> cheapNames(Map<String, double> cart, double limit) {
  return cart.keys.where((name) => cart[name]! < limit).toList()..sort();
}

void main() {
  final cart = {'tea': 3.5, 'rice': 12.0, 'bread': 1.25};
  print(total(cart));
  print(cheapNames(cart, 5));
}
