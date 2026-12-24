import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

List<String> shown() => [
  for (final t in widgets<ListTile>())
    if (t.title case Text(:final data?)) data,
];

void main() => checkApp(user.main, [
  () async {
    if (!await type('an')) return 'No text field';
    return same(shown(), ['Amman', 'Oran']);
  },
  () async {
    await type('CAIRO');
    return same(shown(), ['Cairo']);
  },
  () async {
    await type('xyz');
    return want(shown().isEmpty && hasText('No city found'), 'On the screen: ${texts()}');
  },
  () async {
    await tap(Icons.clear);
    return same(shown(), ['Amman', 'Cairo', 'Doha', 'Oran', 'Tunis']);
  },
]);
