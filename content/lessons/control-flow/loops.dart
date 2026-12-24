void main() {
  for (var i = 1; i <= 3; i++) {
    print('Lap $i');
  }

  final fruits = ['fig', 'date', 'grape'];
  for (final fruit in fruits) {
    if (fruit == 'date') continue;
    print('I like $fruit');
  }

  var coins = 20;
  while (coins >= 7) {
    coins -= 7;
    print('Bought one, $coins coins left');
  }
}
