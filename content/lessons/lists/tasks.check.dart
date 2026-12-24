import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

int ticked() => widgets<CheckboxListTile>().where((w) => w.value == true).length;

void main() => checkApp(user.main, [
  () => want(count<CheckboxListTile>() == 3 && hasText('3 left'), 'Rows: ${count<CheckboxListTile>()}, texts: ${texts()}'),
  () async {
    await tap('Call Hana');
    return want(ticked() == 1 && hasText('2 left'), 'Ticked: ${ticked()}, texts: ${texts()}');
  },
  () async {
    await tap('Call Hana');
    return want(ticked() == 0 && hasText('3 left') && count<CheckboxListTile>() == 3, 'Ticked: ${ticked()}, texts: ${texts()}');
  },
]);
