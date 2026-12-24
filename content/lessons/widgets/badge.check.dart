import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () => same(count<user.PriceTag>(), 2),
  () => want(hasText('Tea') && hasText('Cake'), 'On the screen: ${texts()}'),
  () => want(hasText(r'$2.50') && hasText(r'$4.00'), 'On the screen: ${texts()}'),
  () => want(countInside<Text, Row>() >= 4, 'The texts are not inside a Row'),
]);
