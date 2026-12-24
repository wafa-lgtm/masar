---
title: State
summary: Screens that change, and the setState call that makes them.
minutes: 10
---
**State** is any data that can change while the app runs and that the screen depends on: a counter, a text being typed, whether a box is ticked.

A `StatelessWidget` cannot hold state. A `StatefulWidget` can. It comes in two classes:

@run lamp.dart

- `Lamp` is the widget. It is thrown away and made again all the time.
- `_LampState` stays alive as long as the lamp is on the screen. Your variables live here.

## setState

```dart
setState(() => _on = !_on);
```

This does two things: it changes the variable, **and** it tells Flutter to call `build` again. Now delete `setState` in the sample, leaving just `_on = !_on;`, and restart. The variable changes, but the picture doesn’t. This is the classic beginner bug: *nothing happens when I press the button*.

:::warn build must only describe
`build` may run 60 times a second. Never load data, call `setState`, or start a timer in it. `setState() called during build` is the error you get.
:::

## The life of a State

| Method | When | Use it to |
|---|---|---|
| `initState` | once, at the start | create controllers, start loading |
| `build` | after every change | describe the screen |
| `didUpdateWidget` | the parent sent new settings | react to them |
| `dispose` | once, at the end | close controllers, cancel timers |

```dart
late final TextEditingController _name;

@override
void initState() {
  super.initState();
  _name = TextEditingController();
}

@override
void dispose() {
  _name.dispose();
  super.dispose();
}
```

What you create in `initState`, you close in `dispose`.

## Where should state live?

Put it in the **lowest widget that covers everyone who needs it**. If two widgets need the same value, move it up to their common parent. The parent passes the value down, and a callback to change it:

```dart
class QuantityPicker extends StatelessWidget {
  const QuantityPicker({super.key, required this.value, required this.onChanged});
  final int value;
  final ValueChanged<int> onChanged;
  …
      onPressed: () => onChanged(value + 1),
}
```

**Data goes down, events go up.** Remember that line, because every larger design is built on it.

@exercise likes
