String displayName(String? nickname, String? fullName) {
  if (nickname != null && nickname.isNotEmpty) return nickname;
  return fullName ?? 'Guest';
}

void main() {
  print(displayName('Mimi', 'Mariam Ali'));
  print(displayName(null, 'Mariam Ali'));
}
