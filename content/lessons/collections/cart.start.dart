double total(Map<String, double> cart) {
  return 0;
}

List<String> cheapNames(Map<String, double> cart, double limit) {
  return [];
}

void main() {
  final cart = {'tea': 3.5, 'rice': 12.0, 'bread': 1.25};
  print(total(cart));
  print(cheapNames(cart, 5));
}
