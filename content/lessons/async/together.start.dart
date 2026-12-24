Future<String> loadUser() =>
    Future.delayed(const Duration(milliseconds: 300), () => 'Rim');

Future<int> loadNews() =>
    Future.delayed(const Duration(milliseconds: 300), () => 3);

Future<String> loadScreen() async {
  final user = await loadUser();
  final news = await loadNews();
  return 'Hello $user, $news news';
}

Future<void> main() async {
  final watch = Stopwatch()..start();
  print(await loadScreen());
  print('${watch.elapsedMilliseconds} ms');
}
