import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () async {
    await tap('Choose a size', wait: 900);
    return want(center(user.SizePage) != null, 'SizePage did not open');
  },
  () async {
    await tap('Large', wait: 900);
    return seesText('Size: Large');
  },
  () async {
    await tap('Choose a size', wait: 900);
    if (!await tap(BackButton, wait: 900)) return 'No back button';
    return seesText('Size: Large');
  },
]);
