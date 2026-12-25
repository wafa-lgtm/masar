import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () => noErrors(),
  () {
    final price = rectOf('24.00'), screen = rectOf(Scaffold);
    if (price == null || screen == null) return 'The price is gone';
    return want(price.right <= screen.right, 'The price ends at ${price.right.round()}, the screen at ${screen.right.round()}');
  },
  () {
    final screen = rectOf(Scaffold)!;
    final hidden = [
      for (final tag in ['natural', 'handmade', 'no perfume', 'gift', 'set of twelve', 'new'])
        if (rectOf(tag) == null || rectOf(tag)!.right > screen.right) tag,
    ];
    return want(hidden.isEmpty, 'Not visible: $hidden');
  },
]);
