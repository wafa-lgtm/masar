String describe(String name, int age) {
  if (age > 0) {
    return '$name is $age';
  }
  // For age 0: '$name was just born'
}

void main() {
  final name = 'Hana'
  int age = '21';
  prnt(describe(name, age));
}
