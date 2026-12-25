String describe(String name, int age) {
  if (age > 0) {
    return '$name is $age';
  }
  return '$name was just born';
}

void main() {
  final name = 'Hana';
  int age = 21;
  print(describe(name, age));
}
