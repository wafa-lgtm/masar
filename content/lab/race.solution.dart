/// A slow server: short questions take longer.
Future<String> search(String text) async {
  await Future.delayed(Duration(milliseconds: 90 - text.length * 25));
  return 'Results for "$text"';
}

class SearchModel {
  String result = '';
  int _latest = 0;

  Future<void> type(String text) async {
    final mine = ++_latest;
    final answer = await search(text);
    if (mine == _latest) result = answer;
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
