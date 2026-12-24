import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () => noErrors(),
  () {
    final message = widgets<Text>().where((t) => (t.data ?? '').startsWith('Are we')).firstOrNull;
    if (message == null) return 'The message is gone';
    return want(message.maxLines == 1 && message.overflow == TextOverflow.ellipsis, 'maxLines: ${message.maxLines}, overflow: ${message.overflow}');
  },
  () {
    final time = rectOf('09:41'), screen = rectOf(Scaffold);
    if (time == null || screen == null) return 'The time is gone';
    return want(time.right <= screen.right && time.right > screen.right - 40, 'The time ends at ${time.right.round()} on a screen ${screen.right.round()} wide');
  },
]);
