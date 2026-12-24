import 'dart:convert';

import 'check.dart';
import 'main.dart' as user;

user.Weather read(String text) => user.Weather.fromJson(jsonDecode(text) as Map<String, dynamic>);
const full = '{"city": "Rabat", "days": [{"day": "Wed", "max": 21}, {"day": "Thu", "max": 22.5}]}';

void main() => check([
  () => same(read(full).city, 'Rabat'),
  () => same([for (final d in read(full).days) d.name], ['Wed', 'Thu']),
  () => same([for (final d in read(full).days) d.max], [21.0, 22.5]),
  () => same(read('{"city": "Rabat"}').days.length, 0),
]);
