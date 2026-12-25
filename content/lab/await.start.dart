Future<String> fetchName() async {
  await Future.delayed(const Duration(milliseconds: 20));
  return 'Noor';
}

Future<int> fetchCount(String box) async {
  await Future.delayed(const Duration(milliseconds: 20));
  return box == 'inbox' ? 2 : 1;
}

Future<String> greeting() async {
  final name = fetchName();
  var count = 0;
  ['inbox', 'family'].forEach((box) async {
    count += await fetchCount(box);
  });
  return 'Welcome, $name ($count new messages)';
}

Future<void> main() async {
  print(await greeting());
}
