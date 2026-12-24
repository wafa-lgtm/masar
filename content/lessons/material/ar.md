---
title: ‏Material والسمات
summary: هيكل الشاشة، وأجزاء جاهزة، ومكان واحد لألوانك.
minutes: 9
---
‏`Scaffold` هو هيكل الشاشة العادية، وفيه أماكن ثابتة للأجزاء المعتادة:

@run scaffold.dart

استخدم المفتاح في الشريط العلوي للانتقال إلى الوضع الداكن. تتغير كل الألوان دون أن يعلم أي عنصر بذلك.

## السمة

```dart
MaterialApp(
  theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal)),
  darkTheme: ThemeData(
    colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal, brightness: Brightness.dark),
  ),
  themeMode: ThemeMode.system,
)
```

تصنع `fromSeed` مجموعة كاملة من الألوان المتناسقة من لون واحد. وفي عناصرك اطلب **دورًا** لا لونًا بعينه:

```dart
final colors = Theme.of(context).colorScheme;
Container(color: colors.primaryContainer,
  child: Text('Hi', style: TextStyle(color: colors.onPrimaryContainer)))
```

‏`primary` للإجراء الرئيسي، و`surface` للخلفيات، و`error` للمشكلات. ولكل منها شريك يبدأ بـ `on` للنص الذي فوقه. وبهذه الأزواج يبقى النص مقروءًا في الوضعين الفاتح والداكن.

## أجزاء ستستخدمها كثيرًا

| ما تحتاج إليه | العنصر |
|---|---|
| الإجراء الرئيسي | `FilledButton` |
| إجراء ثانوي | `OutlinedButton` و`TextButton` |
| رسالة قصيرة في الأسفل | `ScaffoldMessenger.of(context).showSnackBar(…)` |
| سؤال | `showDialog` مع `AlertDialog` |
| لوحة من الأسفل | `showModalBottomSheet` |
| من 3 إلى 5 أقسام رئيسية | `NavigationBar` |
| صف في قائمة | `ListTile` |

الزر الذي فيه `onPressed: null` معطّل ويظهر كذلك.

```dart
final yes = await showDialog<bool>(
  context: context,
  builder: (context) => AlertDialog(
    title: const Text('Delete this note?'),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context, false), child: const Text('Keep it')),
      FilledButton(onPressed: () => Navigator.pop(context, true), child: const Text('Delete')),
    ],
  ),
);
if (yes == true) delete();
```

## مظهر Apple

توجد `CupertinoApp` و`CupertinoButton` وغيرهما في `package:cupertino_ui`. ولبعض عناصر Material صيغة `.adaptive` مثل `Switch.adaptive` تأخذ مظهر النظام الذي تعمل عليه. وتستخدم معظم التطبيقات Material في كل مكان مع ألوانها وأشكالها الخاصة.

@exercise snack
