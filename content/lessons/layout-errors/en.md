---
title: Layout errors
summary: The five messages you will meet, with a cure for each.
minutes: 10
---
Layout errors look frightening, but there are only a few. All of them come from the rule you know: *constraints go down, sizes go up*.

## 1. A RenderFlex overflowed

Yellow and black stripes. The children of a `Row` or `Column` need more room than there is.

- One long text → wrap it in `Expanded`.
- Too much content for the height → `SingleChildScrollView` or `ListView`.
- Many small things in a row → `Wrap`.

## 2. Vertical viewport was given unbounded height

A `ListView` inside a `Column`. The list asks “how high may I be?”, and the column says “no limit”.

- Wrap the list in `Expanded`.
- Or, for a short list inside a page that scrolls, put its rows directly into the `Column`: `for (final x in items) Row(…)`.

## 3. An InputDecorator … cannot have an unbounded width

A `TextField` inside a `Row`. It is the same problem sideways, with the same cure: `Expanded`.

## 4. Incorrect use of ParentDataWidget

An `Expanded` or `Positioned` with the wrong parent. `Expanded` belongs directly in a `Row` or `Column`, and `Positioned` in a `Stack`. Usually a `Padding` or `Container` got in between. Move it inside the `Expanded`.

## 5. RenderBox was not laid out

This is an echo. Scroll up: the real error stands before it.

@run broken.dart

Run it, read the console, and repair it. There are two errors, one after the other. You find the pattern in the list above.

## Seeing the boxes

```dart
import 'package:flutter/rendering.dart';

void main() {
  debugPaintSizeEnabled = true;   // outlines around everything
  runApp(const MyApp());
}
```

In DevTools, the Inspector has a button for the same thing, plus the **Flex explorer**, which shows how much each child asked for.

To see what a widget is told, ask it:

```dart
LayoutBuilder(builder: (context, c) { debugPrint('$c'); return child; })
```

`BoxConstraints(0.0<=w<=393.0, 0.0<=h<=Infinity)` reads: any width up to 393, any height at all. Now you know why the list complained.

@exercise chat
