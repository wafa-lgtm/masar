import 'package:material_ui/material_ui.dart';

import 'main.dart' as user;
import 'ui.dart';

List<String> names() => [for (final r in widgets<user.HabitRow>()) r.habit.name];

Future<bool> deleteWalk() async {
  final row = rectOf('Walk');
  for (final b in elements().where((e) => e.widget is user.HabitRow)) {
    final habit = (b.widget as user.HabitRow);
    if (habit.habit.name == 'Walk') {
      habit.onDelete();
      await pump(500);
      return row != null;
    }
  }
  return false;
}

void main() => checkApp(user.main, [
  () async {
    if (!await deleteWalk()) return 'The row Walk was not found';
    return same(names(), ['Read', 'Sleep early']);
  },
  () => want(has<SnackBarAction>() && hasText('Undo'), 'No snack bar with the action Undo'),
  () async {
    if (!await tap('Undo')) return 'Undo cannot be pressed';
    return same(names(), ['Read', 'Walk', 'Sleep early']);
  },
]);
