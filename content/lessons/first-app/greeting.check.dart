import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () => seesText('I am learning Flutter'),
  () => want(center(Icons.rocket_launch) != null, 'No Icon(Icons.rocket_launch) on the screen'),
  () => seesText('Day 1'),
  () {
    final a = center('I am learning Flutter'), b = center(Icons.rocket_launch), c = center('Day 1');
    if (a == null || b == null || c == null) return 'Something is still missing';
    return want(a.dy < b.dy && b.dy < c.dy, 'The order on the screen is different');
  },
]);
