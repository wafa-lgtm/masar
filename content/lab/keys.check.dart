import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

List<String> ticked() => [
  for (final t in widgets<CheckboxListTile>())
    if (t.value == true) (t.title! as Text).data!,
];

void main() => checkApp(user.main, [
  () async {
    await tap('Adam');
    return same(ticked(), ['Adam']);
  },
  () async {
    await tap('Remove first');
    return same(ticked(), <String>[]);
  },
  () async {
    await tap('Dina');
    await tap('Remove first');
    return same(ticked(), ['Dina']);
  },
]);
