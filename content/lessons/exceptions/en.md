---
title: When things go wrong
summary: Throw, catch, and decide what the user should see.
minutes: 8
---
Some problems are outside your control: no network, a broken file, a user who types letters into a number field. Dart reports them by **throwing**. If nobody catches the error, the current work stops.

@run catch.dart

Step through it and watch where the program jumps when `int.parse` fails.

## The parts

```dart
try {
  await upload(file);
} on SocketException {
  show('No connection');
} on FormatException catch (e) {
  show('Bad file: ${e.message}');
} finally {
  hideSpinner(); // always runs
}
```

- `on Type` catches one kind only. Add `catch (e)` when you need the details.
- `finally` runs in every case, also after a `return`.
- `rethrow` passes the same error on after you have noted it.

## Exception or Error?

| | Means | What you do |
|---|---|---|
| `Exception`, such as `FormatException` | The world did something you must expect | Catch it, tell the user |
| `Error`, such as `RangeError`, `TypeError` | **Your code has a bug** | Don’t catch it. Fix the code |

:::warn Never write an empty catch
```dart
try {
  save();
} catch (_) {}
```
The app now loses data in silence, and you will search for hours. If you really want to ignore an error, write a comment that says why, and at least print it.
:::

## Make your own

```dart
class NotEnoughMoney implements Exception {
  final double missing;
  NotEnoughMoney(this.missing);
  @override
  String toString() => 'You need $missing more';
}

if (price > balance) throw NotEnoughMoney(price - balance);
```

## Sometimes a value is better

If failure is *normal*, don’t throw. `int.tryParse` returns null, and a `sealed class Result` from the patterns lesson forces the caller to deal with both outcomes. Save exceptions for the unusual.

@exercise withdraw
