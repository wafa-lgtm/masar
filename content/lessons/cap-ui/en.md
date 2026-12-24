---
title: The screen
summary: Connect the rules to something you can touch.
minutes: 12
---
Between the rules and the screen stands `HabitList`, a `ChangeNotifier`. It holds all habits, and it is the only place where they change:

```dart
void toggle(String id, DateTime day) {
  final i = _habits.indexWhere((h) => h.id == id);
  if (i < 0) return;
  _habits[i] = _habits[i].toggled(day);
  notifyListeners();
}
```

The screen asks it for `habits`, and passes on what people do. That is the whole connection.

## Ask for a name

A dialog with a text field needs a controller, and a controller needs `dispose`. So the dialog gets its own `StatefulWidget`. It answers through `Navigator.pop(context, _name.text)`:

```dart
final name = await showDialog<String>(
  context: context,
  builder: (context) => const NameDialog(),
);
if (name != null) list.add(name);
```

`add` itself refuses empty names. A rule like this belongs into the model, so that it holds for every screen that ever adds a habit.

@exercise screen

:::tip When you get stuck
Do one thing at a time. First show the names in a `ListView`. Press Run. Then the tick, then the streak, then the dialog. Four small steps are quicker than one large one.
:::

## On your computer

```text
lib/
  main.dart
  domain/habit.dart
  ui/habit_list.dart
  ui/habits_screen.dart
  ui/name_dialog.dart
```

Move each class into its file, and let the editor add the imports: put the cursor on the red name and press <kbd>Ctrl</kbd> <kbd>.</kbd>, or <kbd>⌘</kbd> <kbd>.</kbd> on a Mac.
