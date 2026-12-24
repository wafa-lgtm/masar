int ticketPrice(int age) {
  if (age < 6) return 0;
  if (age < 18) return 5;
  if (age < 65) return 10;
  return 7;
}

bool isCorrect(int Function(int age) price) {
  const expected = {0: 0, 5: 0, 6: 5, 17: 5, 18: 10, 64: 10, 65: 7, 90: 7};
  return expected.entries.every((e) => price(e.key) == e.value);
}

void main() {
  print('The right function: ${isCorrect(ticketPrice)}');
  print('Everybody pays 10: ${isCorrect((age) => 10)}');
}
