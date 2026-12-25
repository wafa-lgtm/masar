// A stream delivers values over time.
Stream<int> countdown(int from) async* {
  for (var i = from; i > 0; i--) {
    yield i;
    await Future.delayed(const Duration(milliseconds: 400));
  }
}

Future<void> main() async {
  await for (final n in countdown(5)) {
    print('$n…');
  }
  print('Go!');

  final even = await Stream.fromIterable([1, 2, 3, 4, 5, 6])
      .where((n) => n.isEven)
      .map((n) => n * n)
      .toList();
  print(even);
}
