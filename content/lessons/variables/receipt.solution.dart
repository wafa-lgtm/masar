String receipt(int count, double price) {
  final total = count * price;
  return '$count x ${price.toStringAsFixed(2)} = ${total.toStringAsFixed(2)}';
}

void main() {
  print(receipt(3, 2.5));
}
