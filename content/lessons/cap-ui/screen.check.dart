import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

int ticked() => widgets<CheckboxListTile>().where((w) => w.value == true).length;

void main() => checkApp(user.main, [
  () => want(count<CheckboxListTile>() == 2 && hasText('Walk') && hasText('Streak: 0'), 'On the screen: ${texts()}'),
  () async {
    await tap('Walk');
    return want(ticked() == 1 && hasText('Streak: 1'), 'Ticked: ${ticked()}, on the screen: ${texts()}');
  },
  () async {
    await tap(Icons.add);
    if (!await type('Drink water')) return 'No text field in a dialog';
    if (!await tap('Add')) return 'No button Add';
    return want(!has<AlertDialog>() && count<CheckboxListTile>() == 3 && hasText('Drink water'), 'On the screen: ${texts()}');
  },
  () async {
    await tap(Icons.add);
    await type('   ');
    await tap('Add');
    return same(count<CheckboxListTile>(), 3);
  },
]);
