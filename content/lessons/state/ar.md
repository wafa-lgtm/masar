---
title: الحالة
summary: شاشات تتغير، واستدعاء setState الذي يجعلها تتغير.
minutes: 10
---
**الحالة** (state) هي أي بيانات يمكن أن تتغير أثناء عمل التطبيق وتعتمد عليها الشاشة: عدّاد، أو نص يُكتب، أو مربع محدد أم لا.

لا يستطيع `StatelessWidget` أن يحتفظ بحالة، أما `StatefulWidget` فيستطيع، وهو يأتي في صنفين:

@run lamp.dart

- ‏`Lamp` هو العنصر، ويُرمى ويُنشأ من جديد باستمرار.
- ‏`_LampState` يبقى حيًا ما دام المصباح على الشاشة، وهنا تعيش متغيراتك.

## ‏setState

```dart
setState(() => _on = !_on);
```

يفعل هذا السطر شيئين: يغيّر المتغير، **ويخبر** Flutter أن يستدعي `build` من جديد. احذف الآن `setState` من المثال واترك `_on = !_on;` فقط، ثم أعد التشغيل. يتغير المتغير لكن الصورة لا تتغير. هذا خطأ المبتدئين الشهير: *أضغط الزر ولا يحدث شيء*.

:::warn مهمة build الوصف فقط
قد تُنفَّذ `build` ستين مرة في الثانية. لا تحمّل فيها بيانات ولا تستدعِ `setState` ولا تبدأ مؤقتًا. ستحصل على الخطأ `setState() called during build`.
:::

## حياة الـ State

| الدالة | متى | استخدمها من أجل |
|---|---|---|
| `initState` | مرة واحدة في البداية | إنشاء المتحكمات وبدء التحميل |
| `build` | بعد كل تغيير | وصف الشاشة |
| `didUpdateWidget` | عندما يرسل الأب إعدادات جديدة | الاستجابة لها |
| `dispose` | مرة واحدة في النهاية | إغلاق المتحكمات وإلغاء المؤقتات |

```dart
late final TextEditingController _name;

@override
void initState() {
  super.initState();
  _name = TextEditingController();
}

@override
void dispose() {
  _name.dispose();
  super.dispose();
}
```

ما تنشئه في `initState` تغلقه في `dispose`.

## أين تعيش الحالة؟

ضعها في **أدنى عنصر يغطي كل من يحتاج إليها**. إن احتاج عنصران إلى القيمة نفسها فارفعها إلى أبيهما المشترك، ويمرر الأب القيمة إلى الأسفل مع دالة لتغييرها:

```dart
class QuantityPicker extends StatelessWidget {
  const QuantityPicker({super.key, required this.value, required this.onChanged});
  final int value;
  final ValueChanged<int> onChanged;
  …
      onPressed: () => onChanged(value + 1),
}
```

**البيانات تنزل والأحداث تصعد.** تذكر هذه الجملة، فكل تصميم أكبر مبني عليها.

@exercise likes
