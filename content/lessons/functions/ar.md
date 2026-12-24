---
title: الدوال
summary: المعاملات المسمّاة، والدوال القصيرة، وتمرير الدوال كقيم.
minutes: 9
---
```dart
int add(int a, int b) {
  return a + b;
}
```

يأتي نوع القيمة المعادة أولًا، و`void` تعني أن لا شيء يعود. وعندما يكون جسم الدالة عبارة واحدة استخدم السهم:

```dart
int add(int a, int b) => a + b;
```

`=> x` اختصار لـ `{ return x; }`. وهو يقبل عبارة واحدة فقط، بلا كتل `if` وبلا فواصل منقوطة في الداخل.

## المعاملات المسمّاة

انظر إلى هذا السطر من Flutter:

```dart
Text('Hello', maxLines: 1, textAlign: TextAlign.center)
```

`'Hello'` معامل موضعي. أما `maxLines` و`textAlign` فمعاملان **مسمّيان**: يأتيان بأي ترتيب ومعظمهما اختياري. تُعرّفهما بالأقواس المعقوفة:

```dart
void greet(String name, {String greeting = 'Hello', required int age}) {
  print('$greeting $name, $age');
}

greet('Rana', age: 20);
greet('Rana', age: 20, greeting: 'Hi');
```

- مع قيمة افتراضية يمكنك حذفه.
- ‏`required` تعني أن على المستدعي إعطاءه.
- بدون هذا ولا ذاك يجب أن يسمح النوع بـ null: ‏`{String? title}`.

تُبنى كل الـ widgets تقريبًا بمعاملات مسمّاة، فأتقن هذه الصيغة.

## الدوال قيم

يمكنك حفظ دالة في متغير أو إعطاؤها لدالة أخرى:

@run callback.dart

الدالة التي لا اسم لها، مثل `(name) => 'Hi $name'`، تسمى **دالة مجهولة**. وعندما تمررها ليستدعيها غيرك لاحقًا تسمى **callback**. هكذا تعمل الأزرار:

```dart
FilledButton(onPressed: save, child: Text('Save'))
FilledButton(onPressed: () => save(), child: Text('Save'))
FilledButton(onPressed: save(), child: Text('Save')) // wrong
```

السطر الثالث يستدعي `save` فورًا أثناء بناء الشاشة ويسلّم نتيجتها. **بلا أقواس تعني «هذه هي الدالة»، ومع الأقواس تعني «نفّذها الآن».**

## النطاق والإغلاقات

يعيش المتغير داخل الأقواس التي أُنشئ فيها. والدالة المنشأة في الداخل تستطيع استخدامه لاحقًا:

```dart
Function counter() {
  var count = 0;
  return () => ++count;
}
```

كل استدعاء لـ `counter()` ينشئ `count` جديدًا، وتتذكر الدالة المعادة نسختها الخاصة. هذا هو *الإغلاق* (closure). وأنت تستخدمه كلما غيّر زر متغيرًا من حوله.

@exercise repeat
