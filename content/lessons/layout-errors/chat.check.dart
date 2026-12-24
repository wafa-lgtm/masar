import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () => noErrors(),
  () {
    final screen = rectOf(Scaffold), field = rectOf(TextField), button = rectOf(Icons.send);
    if (screen == null || field == null || button == null) return 'The field or the button is gone';
    return want(field.right <= button.left && button.right <= screen.right && button.bottom <= screen.bottom, 'Field: $field, button: $button');
  },
  () {
    final list = rectOf(ListView), field = rectOf(TextField);
    if (list == null || field == null) return 'The list is gone';
    return want(list.height > 150 && list.bottom <= field.top + 9 && hasText('Message 1'), 'The list is ${list.height.round()} high');
  },
]);
