import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () {
    final f = user.Favorites()..toggle('Petra')..toggle('Fez')..toggle('Petra');
    return want(f.count == 1 && f.contains('Fez') && !f.contains('Petra'), 'After Petra, Fez, Petra: count ${f.count}, Fez ${f.contains('Fez')}, Petra ${f.contains('Petra')}');
  },
  () {
    var calls = 0;
    final f = user.Favorites()..addListener(() => calls++);
    f..toggle('Petra')..toggle('Petra');
    return want(calls == 2, 'Listeners were told $calls times after 2 changes');
  },
  () async {
    await tap('Luxor');
    return want(hasText('Favorites: 1') && center(Icons.favorite) != null, 'On the screen: ${texts()}');
  },
]);
