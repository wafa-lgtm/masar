import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () {
    final box = widgets<AnimatedContainer>().firstOrNull;
    if (box == null) return 'No AnimatedContainer on the screen';
    return same(box.duration.inMilliseconds, 300);
  },
  () async {
    await tap('Add', wait: 60);
    final early = rectOf(AnimatedContainer)!.width;
    await pump(600);
    final late = rectOf(AnimatedContainer)!.width;
    return want(early > 60 && early < 120 && late == 120, 'Width shortly after: ${early.round()}, in the end: ${late.round()}');
  },
  () async {
    for (var i = 0; i < 5; i++) await tap('Add', wait: 60);
    await pump(600);
    return same(rectOf(AnimatedContainer)!.width, 240);
  },
]);
