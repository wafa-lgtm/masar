---
title: كل أحجام الشاشات
summary: تطبيق واحد يناسب هاتفًا صغيرًا ولوحيًا ونافذة عريضة، ويتحدث العربية.
minutes: 9
---
قد يعمل التطبيق نفسه على هاتف عرضه 320 وفي نافذة متصفح عرضها 1600. لا تسأل «هل هذا جهاز لوحي؟» بل اسأل **«ما المساحة المتاحة لي؟»**

@run wide.dart

افتحه أيضًا في [المختبر الحر](#/playground) حيث يمكنك تغيير عرض المعاينة.

## طريقتان للسؤال

```dart
LayoutBuilder(
  builder: (context, constraints) =>
      constraints.maxWidth >= 600 ? const WideView() : const NarrowView(),
)

final width = MediaQuery.sizeOf(context).width;
```

يعطي `LayoutBuilder` المساحة المتاحة لهذا العنصر، ويعطي `MediaQuery` حجم النافذة كلها. فضّل الأول داخل الصفحات، لأن عنصرك قد يشغل جزءًا من النافذة فقط.

حدود شائعة: تحت 600 عمود واحد وشريط سفلي، ومن 600 شريط جانبي `NavigationRail`، ومن 840 قائمة وتفاصيل جنبًا إلى جنب.

## عادات صغيرة تنقذك

- استخدم `Expanded` و`Wrap` و`maxWidth` بدل العروض الثابتة.
- دع النص يكبر، فبعض الناس يستخدمون خطًا كبيرًا على هواتفهم. اختبر مع 200%.
- اجعل كل ما يُضغط عليه 48 × 48 على الأقل.
- ضع `SafeArea` حول محتوى الصفحات التي تملأ الشاشة.
- على سطح المكتب والويب يستخدم الناس فأرة ولوحة مفاتيح: أضف `Tooltip` لأزرار الأيقونات، وتأكد أن مفتاح `Tab` يصل إلى كل شيء.

## العربية ولغات أخرى

يعكس Flutter التخطيط كله للغات التي تُكتب من اليمين إلى اليسار، بشرط أن تستخدم **البداية والنهاية** بدل اليسار واليمين:

```dart
EdgeInsetsDirectional.only(start: 16)
AlignmentDirectional.centerStart
```

لترجمة تطبيقك:

```bash
flutter pub add flutter_localizations --sdk=flutter
```

```bash
flutter pub add intl:any
```

اكتب `generate: true` تحت `flutter:` في `pubspec.yaml`، وأضف ملفًا اسمه `l10n.yaml`، واكتب ملفًا لكل لغة:

```json
{ "cartItems": "{count, plural, =0{Empty} one{1 item} other{{count} items}}",
  "@cartItems": { "placeholders": { "count": { "type": "int" } } } }
```

ثم استخدم `AppLocalizations.of(context)!.cartItems(3)`. للعربية ست صيغ للعدد (zero وone وtwo وfew وmany وother)، فلا تبنِ هذه النصوص أبدًا بالصيغة `count == 1 ? … : …`.

@exercise columns
