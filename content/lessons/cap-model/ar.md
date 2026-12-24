---
title: القواعد
summary: صنف واحد يعرف ما هي العادة وكيف يعدّ الأيام.
minutes: 10
---
لا عناصر واجهة اليوم. ستكتب الصنف `Habit`، وتحل الفحوص محل الشاشة.

## قراران

**اليوم نص.** يحتوي `DateTime` على الساعات والدقائق أيضًا، فالتاسعة صباحًا لا تساوي التاسعة مساءً مع أنه اليوم نفسه. لذلك نستخدم التاريخ وحده مفتاحًا:

```dart
String dayKey(DateTime day) => day.toIso8601String().substring(0, 10);   // 2026-12-24
```

**العادة لا تتغير أبدًا.** تعيد `toggled` عادة *جديدة*. وهكذا لا يستطيع أحد تغيير واحدة دون علم الشاشة، ويصبح التراجع سهلًا جدًا: احتفظ بالقديمة.

:::warn ليس في كل يوم 24 ساعة
تعود `today.subtract(const Duration(days: 1))` ‏24 ساعة إلى الوراء. وعند تغيير التوقيت الصيفي قد تصل إلى تاريخ خاطئ. أما `DateTime(year, month, day - 1)` فصحيحة حتى في أول الشهر، ولهذا كُتبت `dayBefore` بهذا الشكل.
:::

## متى تنقطع السلسلة؟

فعلتها يومي الاثنين والثلاثاء، والآن صباح الأربعاء. هل العدد 2 أم 0؟ يجب أن يكون 2، فاليوم لم ينتهِ بعد. إذن ابدأ العد من اليوم إن كان منجزًا، وإلا فمن الأمس.

@exercise habit

## اختبره على حاسوبك

ضع الصنف في `lib/domain/habit.dart` وقاعدة الصباح في `test/habit_test.dart`:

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
