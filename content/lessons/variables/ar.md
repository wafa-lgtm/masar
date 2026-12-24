---
title: المتغيرات والأنواع
summary: أسماء للقيم، والأنواع الأساسية، ونصوص بداخلها قيم.
minutes: 10
---
المتغير اسم لقيمة. ويستنتج Dart النوع من القيمة نفسها:

@run basics.dart

اضغط **تتبّع خطوة خطوة** وراقب المتغيرات وهي تظهر واحدًا بعد الآخر. اللون الأصفر يعلّم القيمة التي تغيّرت للتو.

## var وfinal وconst

| الكلمة | هل تتغير؟ | متى تُعرف القيمة؟ |
|---|---|---|
| `var` | نعم | أثناء تشغيل البرنامج |
| `final` | لا، تُحدَّد مرة واحدة | أثناء تشغيل البرنامج |
| `const` | لا، أبدًا | منذ وقت الترجمة |

```dart
var score = 0;                 // will change
final startedAt = DateTime.now(); // set once, only known now
const maxLives = 3;            // fixed forever
```

**استخدم `final` ما لم تكن متأكدًا من أن القيمة ستتغير.** فالقيمة التي لا تتغير لا تفاجئك لاحقًا. وفي Flutter سترى أيضًا `const` قبل الـ widgets، وهي تتيح لـ Flutter توفير العمل لأن العنصر الثابت لا يحتاج إلى إعادة رسم.

يمكنك كتابة النوع بنفسك. افعل ذلك عندما يجعل الكود أوضح:

```dart
String name = 'Sara';
int age = 20;
double price = 9.99;
bool isOpen = true;
```

لغة Dart **ثابتة الأنواع** (statically typed)، فالمتغير يحتفظ بنوعه طوال حياته:

```dart
var age = 20;   // int from now on
age = 'twenty'; // Error: a String can't be assigned to an int
```

:::note إن كنت قادمًا من Python أو JavaScript
لا تعني `var` أن كل شيء مسموح. يتحدد النوع عند أول قيمة، وكل ما في الأمر أنك لا تكتبه. الكلمة التي تعني «أي شيء» هي `dynamic`، ولن تحتاج إليها تقريبًا.
:::

## الأعداد

```dart
7 / 2    // 3.5  always a double
7 ~/ 2   // 3    whole division
7 % 2    // 1    the rest
```

`int` و`double` نوعان مختلفان، وكلاهما من النوع `num`. حوّل بينهما عن قصد: ‏`3.7.toInt()` تعطي 3، و`3.7.round()` تعطي 4، و`3.toDouble()` تعطي 3.0.

:::note 12 أم 12.0؟
على الهاتف أو سطح المكتب يكتب `print(12.0)` النص `12.0`. أما في المتصفح، ومنه هذه الصفحة، فيكتب `12` لأن للويب نوعًا واحدًا من الأعداد. استخدم `toStringAsFixed` عندما يهمك الشكل.
:::

## النصوص

استخدم علامة الاقتباس المفردة. وضع قيمة داخل النص بواسطة `$`، أو `${…}` إن كانت عبارة:

```dart
final name = 'Omar';
print('Hello $name, your name has ${name.length} letters');
```

لا تختلط النصوص والأعداد من تلقاء نفسها:

```dart
int.parse('42')        // text to number
double.parse('3.5')
42.toString()          // number to text
3.14159.toStringAsFixed(2) // '3.14'
```

توقف `int.parse('abc')` البرنامج بخطأ `FormatException`. أما `int.tryParse('abc')` فتعطي `null`، وهو ما يشرحه الدرس التالي.

ثلاث علامات اقتباس تصنع نصًا من عدة أسطر، و`\n` تعني سطرًا جديدًا داخل النص العادي.

@exercise receipt
