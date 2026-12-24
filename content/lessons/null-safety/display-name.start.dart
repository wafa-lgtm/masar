String displayName(String? nickname, String? fullName) {
  return nickname!;
}

void main() {
  print(displayName('Mimi', 'Mariam Ali'));
  print(displayName(null, 'Mariam Ali'));
}
