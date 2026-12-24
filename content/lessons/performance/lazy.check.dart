import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () => want(count<user.SongRow>() > 0 && count<user.SongRow>() < 100, '${count<user.SongRow>()} rows were built'),
  () {
    final names = [for (final r in widgets<user.SongRow>().take(3)) r.name];
    return same(names, ['Song 0001', 'Song 0002', 'Song 0003']);
  },
  () async {
    final before = user.sortCount;
    await tap(IconButton);
    await tap(IconButton);
    return want(user.sortCount == before && before > 0, 'sortSongs ran ${user.sortCount - before} more times');
  },
]);
