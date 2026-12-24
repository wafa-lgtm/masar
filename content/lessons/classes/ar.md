---
title: الأصناف والكائنات
summary: اجمع البيانات مع الكود الذي يعمل عليها.
minutes: 11
---
الصنف (class) يصف نوعًا من الأشياء، والكائن (object) واحد من هذه الأشياء.

@run account.dart

- ‏`owner` و`_balance` **حقول**، أي بيانات كل كائن.
- ‏`Account(this.owner)` هو **المُنشئ** (constructor). تحفظ `this.owner` القيمة المعطاة في الحقل.
- ‏`deposit` **دالة** تابعة للصنف (method).
- ‏`get isEmpty` ‏**getter**: تبدو كحقل لكنها تُحسب.
- الاسم الذي يبدأ بـ `_` **خاص بملفه**، فلا يستطيع غيره وضع قيمة غير منطقية في `_balance`.

## المُنشئات

تأخذ الأصناف في كود Flutter معاملات مسمّاة في الغالب:

```dart
class Product {
  final String name;
  final double price;
  final bool onSale;

  const Product({required this.name, required this.price, this.onSale = false});

  // A named constructor: a second way to make one.
  const Product.free(this.name) : price = 0, onSale = false;
}

final p = Product(name: 'Pen', price: 1.5);
```

لا توجد كلمة `new`. وإن كانت كل الحقول `final` أمكن أن يكون المُنشئ `const`.

منذ Dart 3.13 يمكنك كتابة الحقول والمُنشئ معًا. يسمى هذا **المُنشئ الأساسي** (primary constructor)، وله المعنى نفسه:

```dart
class Product({
  required final String name,
  required final double price,
  final bool onSale = false,
});
```

سترى الصيغتين. ما زالت معظم الدروس والحزم تستخدم الصيغة الأطول، وكذلك هذه الدورة حيث تحتاج إلى قراءة كود الآخرين.

## الوراثة

```dart
class Animal {
  String sound() => '…';
}

class Cat extends Animal {
  @override
  String sound() => 'Meow';
}
```

يحصل `Cat` على كل ما في `Animal`، وتستبدل `@override` جزءًا منه. ستستخدم هذا في كل ملف Flutter: ‏`class HomePage extends StatelessWidget` ثم `@override Widget build(…)`.

:::tip فضّل وضع كائن داخل كائن
باستثناء توسيع أصناف Flutter نفسها، نادرًا ما تحتاج إلى `extends`. سيارة *فيها* محرك أسهل تعديلًا من سيارة *هي* محرك.
:::

## متى يتساوى كائنان؟

```dart
Product(name: 'Pen', price: 1) == Product(name: 'Pen', price: 1) // false!
```

تسأل `==` افتراضيًا «هل هو الكائن نفسه؟» لا «هل المحتوى واحد؟». وستتعرف في درس قادم إلى السجلات (records) التي تُقارن بالمحتوى.

@exercise timer
