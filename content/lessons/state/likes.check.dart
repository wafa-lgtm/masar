import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

String look() => '${center(Icons.favorite) != null ? 'full' : center(Icons.favorite_border) != null ? 'empty' : 'no heart'}, ${texts().where((t) => t.contains('like')).join()}';

void main() => checkApp(user.main, [
  () => same(look(), 'empty, 10 likes'),
  () async {
    await tap(IconButton);
    return same(look(), 'full, 11 likes');
  },
  () async {
    await tap(IconButton);
    return same(look(), 'empty, 10 likes');
  },
]);
