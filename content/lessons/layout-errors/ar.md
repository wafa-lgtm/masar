---
title: أخطاء التخطيط
summary: الرسائل الخمس التي ستقابلها، ولكل منها علاج.
minutes: 10
---
تبدو أخطاء التخطيط مخيفة لكنها قليلة، وكلها تأتي من القاعدة التي تعرفها: *القيود تنزل والأحجام تصعد*.

## 1. A RenderFlex overflowed

خطوط صفراء وسوداء. يحتاج أبناء `Row` أو `Column` إلى مساحة أكبر من المتاح.

- نص واحد طويل ← لفّه في `Expanded`.
- محتوى أطول من الشاشة ← ‏`SingleChildScrollView` أو `ListView`.
- أشياء صغيرة كثيرة في صف ← ‏`Wrap`.

## 2. Vertical viewport was given unbounded height

‏`ListView` داخل `Column`. تسأل القائمة «كم يمكن أن يكون ارتفاعي؟» ويجيب العمود «بلا حدود».

- لفّ القائمة في `Expanded`.
- أو ضع الصفوف مباشرة في `Column` إن كانت القائمة قصيرة داخل صفحة قابلة للتمرير: `for (final x in items) Row(…)`.

## 3. An InputDecorator … cannot have an unbounded width

‏`TextField` داخل `Row`. المشكلة نفسها لكن أفقيًا، والعلاج نفسه: `Expanded`.

## 4. Incorrect use of ParentDataWidget

‏`Expanded` أو `Positioned` تحت أب غير مناسب. مكان `Expanded` مباشرة داخل `Row` أو `Column`، ومكان `Positioned` داخل `Stack`. وغالبًا يكون `Padding` أو `Container` قد دخل بينهما، فانقله إلى داخل `Expanded`.

## 5. RenderBox was not laid out

هذا مجرد صدى. اصعد في الرسائل، فالخطأ الحقيقي موجود قبله.

@run broken.dart

شغّله واقرأ وحدة التحكم وأصلحه. فيه خطآن يظهران واحدًا بعد الآخر، وتجد النمط في القائمة أعلاه.

## رؤية المربعات

```dart
import 'package:flutter/rendering.dart';

void main() {
  debugPaintSizeEnabled = true;   // outlines around everything
  runApp(const MyApp());
}
```

في DevTools زر يفعل الشيء نفسه داخل Inspector، ومعه **Flex explorer** الذي يعرض كم طلب كل ابن.

ولترى ما الذي يُقال للعنصر اسأله:

```dart
LayoutBuilder(builder: (context, c) { debugPrint('$c'); return child; })
```

تُقرأ `BoxConstraints(0.0<=w<=393.0, 0.0<=h<=Infinity)` هكذا: أي عرض حتى 393، وأي ارتفاع بلا حد. والآن تعرف لماذا اشتكت القائمة.

@exercise chat
