class Account {
  final String owner;
  double _balance = 0;

  Account(this.owner);

  double get balance => _balance;
  bool get isEmpty => _balance == 0;

  void deposit(double amount) {
    if (amount <= 0) return;
    _balance += amount;
  }
}

void main() {
  final a = Account('Yara');
  final b = Account('Karim');
  a.deposit(50);
  a.deposit(-10);
  print('${a.owner}: ${a.balance}');
  print('${b.owner} is empty: ${b.isEmpty}');
}
