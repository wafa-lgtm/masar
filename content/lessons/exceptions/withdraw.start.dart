class NotEnoughMoney implements Exception {
  final int missing;
  NotEnoughMoney(this.missing);
}

String withdraw(int balance, String text) {
  final amount = int.parse(text);
  return 'Left: ${balance - amount}';
}

void main() {
  print(withdraw(100, '30'));
}
