---
title: Building with widgets
summary: Small pieces inside bigger pieces, and how to make your own.
minutes: 10
---
Everything on a Flutter screen is a widget. Learn a handful, and you can build most screens.

| Widget | For |
|---|---|
| `Text` | Words |
| `Icon`, `Image` | Pictures |
| `Column`, `Row` | Several things below or beside each other |
| `Padding`, `SizedBox` | Space |
| `Container`, `DecoratedBox` | Background, border, rounded corners |
| `Center`, `Align` | Position |
| `FilledButton`, `TextButton`, `IconButton` | Actions |

A widget has either one `child`, or a list of `children`.

@run card.dart

Run it, then try: change the colour, swap the icon, and add a third `Text`.

## Style

```dart
Text('Total', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: Colors.indigo))
```

Better, take the style from the app’s theme, so that all screens agree and dark mode works by itself:

```dart
Text('Total', style: Theme.of(context).textTheme.titleLarge)
```

## Make your own widget

When a piece appears twice, or when `build` gets longer than your screen, give the piece its own class. In the sample above, `PersonCard` is such a widget. Its fields are its settings:

```dart
class PersonCard extends StatelessWidget {
  const PersonCard({super.key, required this.name, required this.job});
  final String name;
  final String job;

  @override
  Widget build(BuildContext context) => …;
}
```

- `StatelessWidget` means that this widget only shows what it is given. It holds nothing that changes.
- `super.key` passes an optional `key` on to Flutter. You will need it for lists.
- `context` knows where the widget sits in the tree. `Theme.of(context)` walks up from there to find the theme.

:::tip A class, not a helper method
`Widget buildCard()` inside a class also works, but a widget class is better: Flutter can skip it when nothing changed, you can test it, and the inspector shows its name.
:::

## Why so many `const`?

```dart
const Text('Hello')
```

A constant widget is made once and reused, so Flutter does not even look at it again. The analyzer tells you where `const` is possible, and `dart fix --apply` adds it for you. If you get `Not a constant expression`, something inside depends on a variable: remove that `const`.

@exercise badge
