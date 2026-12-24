String? nicknameOf(String name) => {'Noor Ali': 'Noor'}[name];

void main() {
  print(nicknameOf('Sami Omar') ?? 'no nickname');
  print(nicknameOf('Sami Omar')?.length);

  final nickname = nicknameOf('Noor Ali');
  if (nickname != null) {
    print('$nickname has ${nickname.length} letters');
  }

  int? volume;
  volume ??= 5;
  print('Volume is $volume');
}
