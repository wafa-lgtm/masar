---
title: Records and patterns
summary: Return two values, take data apart, and let the compiler catch the forgotten case.
minutes: 9
---
## Records

A record is a small bundle of values, without a class:

```dart
(double, double) range(List<double> xs) => (xs.reduce(min), xs.reduce(max));

final (low, high) = range(temperatures);
```

Fields can have names: `({String name, int age})`. Two records with the same content are equal, unlike two objects of a normal class.

## Patterns take things apart

```dart
final [first, second, ...rest] = names;
final {'id': id, 'name': name} = json;
final Point(:x, :y) = point;
(a, b) = (b, a); // swap
```

A pattern looks like the thing it opens. `:x` is short for `x: x`.

## Sealed classes: “one of these, and nothing else”

A screen that loads data is in one of three situations. Write exactly that:

@run sealed.dart

`sealed` tells the compiler that these three are *all* the cases. If you delete the `Failed` line from the `switch`, the program does not compile: `not exhaustively matched`. Try it. When you add a fourth case next month, the compiler shows you every place that must handle it.

Compare this with three separate variables `isLoading`, `error` and `data`. They allow nonsense, such as loading *and* failed at the same time.

## Conditions in a pattern

```dart
String describe(Object value) => switch (value) {
  int n when n < 0 => 'negative',
  int() => 'a number',
  String(isEmpty: true) => 'empty text',
  String s => 'text of ${s.length} letters',
  [_, _] => 'a pair',
  _ => 'something else',
};
```

`when` adds any test. Cases are tried from top to bottom, so put the special ones first.

@exercise shapes
