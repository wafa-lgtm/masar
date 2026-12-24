---
title: Decisions and loops
summary: if, switch, for and while, and how to stop a loop that never ends.
minutes: 9
---
## Choosing

```dart
if (temperature > 30) {
  print('Hot');
} else if (temperature > 15) {
  print('Nice');
} else {
  print('Cold');
}
```

The condition must be a `bool`. `if (list.length)` works in JavaScript, but here you write `if (list.isNotEmpty)`.

For one of two values, use the short form:

```dart
final label = count == 1 ? 'item' : 'items';
```

`&&` is and, `||` is or, `!` is not.

## switch that returns a value

When you compare one value with many cases, `switch` is easier to read. It can produce a value:

```dart
final message = switch (code) {
  200 => 'OK',
  404 => 'Not found',
  >= 500 => 'Server problem',
  _ => 'Something else',
};
```

`_` means “everything else”. Dart insists that every possible value is covered, so you cannot forget one. The lesson on patterns goes further.

## Repeating

@run loops.dart

- `for (var i = 0; …)` when you need the number.
- `for (final x in list)` when you only need the items. This is the one you will use most.
- `while (condition)` when you don’t know how many times.
- `break` leaves the loop. `continue` skips to the next round.

Use **Step through** on this program and follow `i` as it changes.

## A loop that never ends

```dart
var n = 10;
while (n > 0) {
  print(n);
}
```

Nothing changes `n`, so this runs forever and the app freezes. In this page the runner notices and stops it. On a phone nobody does.

:::tip Check every `while`
Point at the line inside the loop that brings the condition closer to `false`. If there is none, you found the bug.
:::

@exercise fizz
