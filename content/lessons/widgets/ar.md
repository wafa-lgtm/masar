---
title: البناء بالـ widgets
summary: أجزاء صغيرة داخل أجزاء أكبر، وكيف تصنع أجزاءك الخاصة.
minutes: 10
---
كل ما على شاشة Flutter هو widget. تعلّم القليل منها وستتمكن من بناء معظم الشاشات.

| العنصر | لأي غرض |
|---|---|
| `Text` | الكلمات |
| `Icon` و`Image` | الصور |
| `Column` و`Row` | عدة أشياء تحت بعضها أو بجانب بعضها |
| `Padding` و`SizedBox` | المسافات |
| `Container` و`DecoratedBox` | الخلفية والحدود والزوايا المستديرة |
| `Center` و`Align` | الموضع |
| `FilledButton` و`TextButton` و`IconButton` | الإجراءات |

للعنصر إما `child` واحد أو قائمة `children`.

@run card.dart

شغّله ثم جرّب: غيّر اللون، وبدّل الأيقونة، وأضف `Text` ثالثًا.

## التنسيق

```dart
Text('Total', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: Colors.indigo))
```

والأفضل أن تأخذ التنسيق من سمة التطبيق (theme) لتتوافق كل الشاشات ويعمل الوضع الداكن تلقائيًا:

```dart
Text('Total', style: Theme.of(context).textTheme.titleLarge)
```

## اصنع عنصرك الخاص

عندما يتكرر جزء مرتين، أو تصبح `build` أطول من شاشتك، أعطِ ذلك الجزء صنفًا خاصًا به. في المثال أعلاه `PersonCard` عنصر من هذا النوع، وحقوله هي إعداداته:

```dart
class PersonCard extends StatelessWidget {
  const PersonCard({super.key, required this.name, required this.job});
  final String name;
  final String job;

  @override
  Widget build(BuildContext context) => …;
}
```

- ‏`StatelessWidget` تعني أن العنصر يعرض ما يُعطى له فقط، ولا يحتفظ بشيء يتغير.
- ‏`super.key` تمرر `key` اختياريًا إلى Flutter. ستحتاج إليه مع القوائم.
- ‏`context` يعرف مكان العنصر في الشجرة. وتصعد `Theme.of(context)` من هناك لتجد السمة.

:::tip صنف لا دالة مساعدة
كتابة `Widget buildCard()` داخل الصنف تعمل أيضًا، لكن صنف widget مستقل أفضل: يستطيع Flutter تخطيه عندما لا يتغير شيء، ويمكنك اختباره، ويظهر اسمه في أداة الفحص.
:::

## لماذا كل هذه الـ `const`؟

```dart
const Text('Hello')
```

يُنشأ العنصر الثابت مرة واحدة ويُعاد استخدامه، فلا ينظر إليه Flutter مرة أخرى. يخبرك المحلل أين يمكن وضع `const`، ويضيفها لك الأمر `dart fix --apply`. وإن ظهر لك `Not a constant expression` فهناك شيء في الداخل يعتمد على متغير: احذف تلك الـ `const`.

@exercise badge
