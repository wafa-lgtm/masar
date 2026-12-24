int ticketPrice(int age) {
  if (age < 6) return 0;
  if (age < 18) return 5;
  if (age < 65) return 10;
  return 7;
}

bool isCorrect(int Function(int age) price) {
  return price(30) == 10;
}

void main() {
  print('The right function: ${isCorrect(ticketPrice)}');
  print('Everybody pays 10: ${isCorrect((age) => 10)}');
}
