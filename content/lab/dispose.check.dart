import 'dart:async';

import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

Object? leaked;

void main() => runZonedGuarded(() => checkApp(user.main, [
  () async {
    await tap('Open the timer', wait: 1500);
    final text = texts().where((t) => t.startsWith('Ticks')).join();
    return want(text != 'Ticks: 0' && text.isNotEmpty, 'On the screen: ${texts()}');
  },
  () async {
    if (!await tap(BackButton, wait: 1500)) return 'No back button';
    return want(leaked == null, '$leaked'.split('\n').first);
  },
]), (error, stack) => leaked = error);
