---
title: Variables and types
summary: Names for values, the basic types, and text with values inside.
minutes: 10
---
A variable is a name for a value. Dart works out the type from the value:

@run basics.dart

Press **Step through** and watch the variables appear one by one. Yellow marks the value that just changed.

## var, final, const

| Word | Can it change? | When is the value known? |
|---|---|---|
| `var` | Yes | While the program runs |
| `final` | No, set once | While the program runs |
| `const` | No, never | Already when compiling |

```dart
var score = 0;                 // will change
final startedAt = DateTime.now(); // set once, only known now
const maxLives = 3;            // fixed forever
```

**Use `final` unless you know that it must change.** A value that cannot change cannot surprise you later. In Flutter you will also see `const` in front of widgets: it lets Flutter skip work, because a constant widget never needs to be redrawn.

You can write the type yourself. Do it when it makes the code clearer:

```dart
String name = 'Sara';
int age = 20;
double price = 9.99;
bool isOpen = true;
```

Dart is **statically typed**. A variable keeps its type for life:

```dart
var age = 20;   // int from now on
age = 'twenty'; // Error: a String can't be assigned to an int
```

:::note If you come from Python or JavaScript
`var` does not mean “anything goes”. The type is fixed at the first value; you only don’t have to write it. The word for “anything” is `dynamic`, and you should almost never need it.
:::

## Numbers

```dart
7 / 2    // 3.5  always a double
7 ~/ 2   // 3    whole division
7 % 2    // 1    the rest
```

`int` and `double` are different types, but both are a `num`. Convert between them on purpose: `3.7.toInt()` gives 3, `3.7.round()` gives 4, `3.toDouble()` gives 3.0.

:::note 12 or 12.0?
On a phone or desktop, `print(12.0)` writes `12.0`. In a browser, and so in this page, it writes `12`, because the web has only one kind of number. Use `toStringAsFixed` when the look matters.
:::

## Text

Use single quotes. Put a value into the text with `$`, or `${…}` for an expression:

```dart
final name = 'Omar';
print('Hello $name, your name has ${name.length} letters');
```

Text and numbers don’t mix by themselves:

```dart
int.parse('42')        // text to number
double.parse('3.5')
42.toString()          // number to text
3.14159.toStringAsFixed(2) // '3.14'
```

`int.parse('abc')` stops the program with a `FormatException`. `int.tryParse('abc')` gives `null` instead, which the next lesson explains.

Three quotes make text of several lines. `\n` is a new line inside normal text.

@exercise receipt
