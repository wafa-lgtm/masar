class Person {
  const Person(this.name, {this.nickname});
  final String name;
  final String? nickname;
}

String badge(Person p) {
  final nickname = p.nickname ?? '';
  final shown = nickname.isEmpty ? p.name : nickname;
  return shown[0].toUpperCase();
}

void main() {
  print(badge(const Person('Lina', nickname: 'Lulu')));
  print(badge(const Person('Sami')));
}
