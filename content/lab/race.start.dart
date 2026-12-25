/// A slow server: short questions take longer.
Future<String> search(String text) async {
  await Future.delayed(Duration(milliseconds: 90 - text.length * 25));
  return 'Results for "$text"';
}

class SearchModel {
  String result = '';

  Future<void> type(String text) async {
    result = await search(text);
  }
}

Future<void> main() async {
  final model = SearchModel();
  final first = model.type('t');
  final second = model.type('tea');
  await Future.wait([first, second]);
  print('Typed: tea');
  print('Shown: ${model.result}');
}
