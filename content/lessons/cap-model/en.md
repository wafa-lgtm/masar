---
title: The rules
summary: One class that knows what a habit is, and how to count days.
minutes: 10
---
No widgets today. You write the class `Habit`, and the checks take the place of a screen.

## Two decisions

**A day is a text.** `DateTime` also contains hours and minutes, so 9 in the morning and 9 in the evening are not equal, though it is the same day. As a key we use only the date:

```dart
String dayKey(DateTime day) => day.toIso8601String().substring(0, 10);   // 2026-12-24
```

**A habit never changes.** `toggled` returns a *new* habit. So nobody can change one behind the screen’s back, and undo becomes very easy: keep the old one.

:::warn A day does not always have 24 hours
`today.subtract(const Duration(days: 1))` goes back 24 hours. When the clocks change, that can land on the wrong date. `DateTime(year, month, day - 1)` is right, even on the first of a month. This is why `dayBefore` is written as it is.
:::

## When does a streak end?

You did it on Monday and Tuesday, and now it is Wednesday morning. Is the streak 2 or 0? It should be 2: the day is not over yet. So start counting today if today is done, and otherwise yesterday.

@exercise habit

## Test it on your computer

Put the class in `lib/domain/habit.dart`, and the rule about the morning in `test/habit_test.dart`:

```dart
import 'package:flutter_test/flutter_test.dart';
import 'package:habits/domain/habit.dart';

void main() {
  test('a day that is not over yet does not break the streak', () {
    const habit = Habit(id: '1', name: 'Walk', done: {'2026-12-22', '2026-12-23'});
    expect(habit.streak(DateTime(2026, 12, 24, 8)), 2);
  });
}
```

```bash
flutter test
```
