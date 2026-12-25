import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () async {
    await tap(Icons.add);
    return seesText('1');
  },
  () async {
    await tap(Icons.add);
    await tap(Icons.add);
    return seesText('3');
  },
]);
