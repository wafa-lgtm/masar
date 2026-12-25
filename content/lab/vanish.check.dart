import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () async {
    if (!await type('See you at 6')) return 'No text field';
    await tap('Urgent');
    final text = widgets<EditableText>().firstOrNull?.controller.text;
    return same(text, 'See you at 6');
  },
  () => want(widgets<Switch>().firstOrNull?.value == true, 'The switch is off'),
]);
