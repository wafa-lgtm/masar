import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () => seesText('Small steps every day'),
  () async {
    final before = user.requests;
    for (var i = 0; i < 3; i++) await tap(Icons.favorite, wait: 60);
    return want(user.requests == before, '${user.requests - before} new requests');
  },
  () => want(hasText('Small steps every day') && hasText('3 likes'), 'On the screen: ${texts()}'),
]);
