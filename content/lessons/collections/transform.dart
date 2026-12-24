void main() {
  final prices = [12.0, 4.5, 30.0, 7.25];

  final cheap = prices.where((p) => p < 10).toList();
  print('Cheap: $cheap');

  final labels = prices.map((p) => '\$${p.toStringAsFixed(2)}').toList();
  print(labels.join(' | '));

  final total = prices.fold(0.0, (sum, p) => sum + p);
  print('Total: $total');

  final sorted = [...prices]..sort();
  print('Sorted copy: $sorted');
  print('Original:    $prices');
}
