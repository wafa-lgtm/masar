class NotEnoughMoney implements Exception {
  final int missing;
  NotEnoughMoney(this.missing);
}

String withdraw(int balance, String text) {
  final amount = int.tryParse(text);
  if (amount == null) return 'Please enter a number';
  if (amount > balance) throw NotEnoughMoney(amount - balance);
  return 'Left: ${balance - amount}';
}

void main() {
  print(withdraw(100, '30'));
}
