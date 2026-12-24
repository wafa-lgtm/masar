---
title: Material and themes
summary: The frame of a screen, ready-made parts, and one place for your colours.
minutes: 9
---
`Scaffold` is the frame of a normal screen. It has fixed places for the usual parts:

@run scaffold.dart

Use the switch in the top bar to change to dark mode. All colours follow, and no widget had to know.

## The theme

```dart
MaterialApp(
  theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal)),
  darkTheme: ThemeData(
    colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal, brightness: Brightness.dark),
  ),
  themeMode: ThemeMode.system,
)
```

`fromSeed` makes a full set of matching colours out of one. In your widgets, ask for a **role**, not for a colour:

```dart
final colors = Theme.of(context).colorScheme;
Container(color: colors.primaryContainer,
  child: Text('Hi', style: TextStyle(color: colors.onPrimaryContainer)))
```

`primary` is for the main action, `surface` for backgrounds, `error` for problems. Each has an `on…` partner for text on top of it. With these pairs, text stays readable in light and dark.

## Parts you will use often

| Need | Widget |
|---|---|
| Main action | `FilledButton` |
| Second action | `OutlinedButton`, `TextButton` |
| Short message at the bottom | `ScaffoldMessenger.of(context).showSnackBar(…)` |
| A question | `showDialog` with `AlertDialog` |
| A panel from below | `showModalBottomSheet` |
| 3 to 5 main places | `NavigationBar` |
| A row in a list | `ListTile` |

A button with `onPressed: null` is disabled, and looks like it.

```dart
final yes = await showDialog<bool>(
  context: context,
  builder: (context) => AlertDialog(
    title: const Text('Delete this note?'),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context, false), child: const Text('Keep it')),
      FilledButton(onPressed: () => Navigator.pop(context, true), child: const Text('Delete')),
    ],
  ),
);
if (yes == true) delete();
```

## The Apple look

`CupertinoApp`, `CupertinoButton` and the others live in `package:cupertino_ui`. Some Material widgets have an `.adaptive` form, such as `Switch.adaptive`, which looks like the system it runs on. Most apps use Material everywhere, with their own colours and shapes.

@exercise snack
