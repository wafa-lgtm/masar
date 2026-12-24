---
title: الاختبار
summary: دع الحاسوب يفحص تطبيقك بعد كل تغيير.
minutes: 12
---
الاختبار برنامج صغير يستخدم كودك ويشتكي عندما تكون النتيجة خاطئة. وهديته الحقيقية أنك تستطيع تغيير الكود القديم بلا خوف.

| النوع | يفحص | السرعة | العدد |
|---|---|---|---|
| **الوحدة** (Unit) | دالة أو صنفًا واحدًا | أجزاء من الثانية | كثير |
| **العنصر** (Widget) | شاشة واحدة دون جهاز | سريع | بعض |
| **التكامل** (Integration) | التطبيق كله على جهاز حقيقي | بطيء | قليل |

## اختبار الوحدة

توضع الملفات في `test/` وتنتهي بـ `_test.dart`:

```dart
import 'package:flutter_test/flutter_test.dart';
import 'package:shop/cart.dart';

void main() {
  group('Cart', () {
    late Cart cart;
    setUp(() => cart = Cart());

    test('starts empty', () {
      expect(cart.total, 0);
    });

    test('adds up prices', () {
      cart..add(2.5)..add(4);
      expect(cart.total, 6.5);
    });

    test('refuses negative prices', () {
      expect(() => cart.add(-1), throwsArgumentError);
    });
  });
}
```

```bash
flutter test
```

## اختبار العناصر

```dart
testWidgets('plus button counts up', (tester) async {
  await tester.pumpWidget(const MyApp());
  expect(find.text('0'), findsOneWidget);

  await tester.tap(find.byIcon(Icons.add));
  await tester.pump();                       // draw the next frame

  expect(find.text('1'), findsOneWidget);
});
```

**ابحث، نفّذ، ارسم، تحقق.** نسيان `pump` هو الخطأ المعتاد: بدونها تبقى الشاشة القديمة. وتنتظر `pumpAndSettle` حتى تنتهي كل الحركات، لكنها لا تعود أبدًا ما دام `CircularProgressIndicator` يدور.

## اختبار التكامل

له الشكل نفسه لكنه يوضع في `integration_test/` ويشغّل التطبيق الحقيقي على جهاز:

```bash
flutter test integration_test
```

## البدائل الوهمية

يجب ألا تعتمد الاختبارات على الشبكة. مرّر بديلًا:

```dart
class FakeRepository implements TaskRepository {
  @override
  Future<List<Task>> tasks() async => [Task('Buy bread')];
}
```

تصنع حزمة `mocktail` هذه البدائل لك، وتستطيع التحقق من الاستدعاءات التي حدثت.

## ما الذي يستحق الاختبار؟

القواعد التي تتعلق بالمال أو التواريخ أو القرارات. والأطراف: فارغ، وواحد، وكثير جدًا، وسالب، و`null`. و**كل خطأ تصلحه**: اكتب أولًا اختبارًا يظهره ثم أصلحه، ولن يعود دون أن تراه.

@run mini.dart

يبيّن مشغّل الاختبارات الصغير هذا أن الأمر بلا سحر. يفعل `flutter test` الشيء نفسه براحة أكبر.

@exercise hunter
