---
title: الحركة
summary: اجعل التغييرات تنزلق بدل أن تقفز، وغالبًا بتغيير كلمة واحدة.
minutes: 8
---
تُري الحركة الناس ما الذي تغيّر وإلى أين ذهب، ويعطيك Flutter معظمها بلا جهد يُذكر.

## الحركة الضمنية: غيّر قيمة ويكمل Flutter الطريق

ضع `Animated` قبل اسم العنصر وأضف `duration`:

@run box.dart

كلما تغيرت قيمة انزلق العنصر إلى القيمة الجديدة. وهناك الكثير منها: `AnimatedContainer` و`AnimatedOpacity` و`AnimatedAlign` و`AnimatedPadding` و`AnimatedDefaultTextStyle`. ولتبديل عنصر بآخر استخدم `AnimatedSwitcher`، وأعطِ الابن `key` ليعرف Flutter أنه عنصر جديد.

تحدد `curve` طابع الحركة. تبدأ `Curves.easeOut` سريعة وتهبط بلطف، وهو ما يناسب الأشياء الداخلة إلى الشاشة.

## ‏Hero: طِر إلى الشاشة التالية

لفّ الصورة نفسها في الشاشتين بالـ `tag` نفسه:

```dart
Hero(tag: book.id, child: Image.asset(book.cover))
```

عندما تدفع الشاشة الثانية تطير الصورة إلى مكانها الجديد.

## الحركة الصريحة: عندما تحتاج إلى التحكم

للحركة المتكررة، أو التي تبدؤها وتوقفها بنفسك، استخدم `AnimationController`:

```dart
class _SpinnerState extends State<Spinner> with SingleTickerProviderStateMixin {
  late final _turn = AnimationController(vsync: this, duration: const Duration(seconds: 2))..repeat();

  @override
  void dispose() {
    _turn.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) =>
      RotationTransition(turns: _turn, child: const Icon(Icons.refresh, size: 64));
}
```

يعدّ المتحكم من 0 إلى 1. وتربطه `vsync` بتحديث الشاشة وتوقفه عندما تكون الشاشة مخفية. **تخلص منه دائمًا في dispose.**

## الذوق الجيد

- من 150 إلى 300 جزء من الثانية لمعظم الأشياء. ما زاد على ذلك يبدو بطيئًا في المرة العاشرة.
- حرّك فقط ما تريد أن ينظر إليه المستخدم.
- يصاب بعض الناس بالدوار من الحركة، فاحترم إعداداتهم:

```dart
final still = MediaQuery.disableAnimationsOf(context);
AnimatedContainer(duration: still ? Duration.zero : const Duration(milliseconds: 250), …)
```

@exercise expand
