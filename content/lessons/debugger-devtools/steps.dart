int discounted(int price, int percent) {
  final off = price * percent ~/ 100;
  return price - off;
}

void main() {
  final prices = [40, 60];
  var total = 0;
  for (final price in prices) {
    total += price;
    // 10 percent off, once. Is it?
    total = discounted(total, 10);
  }
  print('Expected: 90');
  print('Total: $total');
}
