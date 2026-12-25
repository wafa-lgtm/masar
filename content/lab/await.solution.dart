Future<String> fetchName() async {
  await Future.delayed(const Duration(milliseconds: 20));
  return 'Noor';
}

Future<int> fetchCount(String box) async {
  await Future.delayed(const Duration(milliseconds: 20));
  return box == 'inbox' ? 2 : 1;
}

Future<String> greeting() async {
  final name = await fetchName();
  var count = 0;
  for (final box in ['inbox', 'family']) {
    final n = await fetchCount(box);
    count += n;
  }
  return 'Welcome, $name ($count new messages)';
}

Future<void> main() async {
  print(await greeting());
}
