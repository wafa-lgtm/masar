import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () async {
    await tap(Icons.delete);
    return want(has<AlertDialog>() && hasText('Delete all photos?'), 'No dialog with that title');
  },
  () async {
    if (!await tap('Cancel')) return 'No Cancel button';
    return want(!has<AlertDialog>() && hasText('12 photos'), 'On the screen: ${texts()}');
  },
  () async {
    await tap(Icons.delete);
    if (!await tap('Delete')) return 'No Delete button';
    return seesText('0 photos');
  },
  () => seesText('Deleted'),
]);
