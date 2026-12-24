---
title: السجلات والأنماط
summary: أعد قيمتين، وفكك البيانات، ودع المترجم يلتقط الحالة المنسية.
minutes: 9
---
## السجلات

السجل (record) حزمة صغيرة من القيم دون الحاجة إلى صنف:

```dart
(double, double) range(List<double> xs) => (xs.reduce(min), xs.reduce(max));

final (low, high) = range(temperatures);
```

ويمكن أن يكون للحقول أسماء: `({String name, int age})`. والسجلان اللذان لهما المحتوى نفسه متساويان، بخلاف كائنين من صنف عادي.

## الأنماط تفكك الأشياء

```dart
final [first, second, ...rest] = names;
final {'id': id, 'name': name} = json;
final Point(:x, :y) = point;
(a, b) = (b, a); // swap
```

يشبه النمط (pattern) الشيء الذي يفتحه. و`:x` اختصار لـ `x: x`.

## الأصناف المغلقة: «واحد من هؤلاء ولا شيء غيرهم»

الشاشة التي تحمّل بيانات تكون في واحدة من ثلاث حالات. اكتب ذلك بالضبط:

@run sealed.dart

تخبر `sealed` المترجم أن هذه الثلاثة هي *كل* الحالات. احذف سطر `Failed` من `switch` ولن يُترجم البرنامج: ‏`not exhaustively matched`. جرّب ذلك. وعندما تضيف حالة رابعة بعد شهر سيريك المترجم كل مكان يجب أن يتعامل معها.

قارن ذلك بثلاثة متغيرات منفصلة: `isLoading` و`error` و`data`. فهي تسمح بحالات غير منطقية، مثل التحميل *والفشل* في الوقت نفسه.

## شروط داخل النمط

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

تضيف `when` أي اختبار تريده. تُجرَّب الحالات من الأعلى إلى الأسفل، فضع الحالات الخاصة أولًا.

@exercise shapes
