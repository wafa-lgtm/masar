---
title: الشاشة
summary: صِل القواعد بشيء يمكنك لمسه.
minutes: 12
---
بين القواعد والشاشة يقف `HabitList` وهو `ChangeNotifier`. يحتفظ بكل العادات، وهو المكان الوحيد الذي تتغير فيه:

```dart
void toggle(String id, DateTime day) {
  final i = _habits.indexWhere((h) => h.id == id);
  if (i < 0) return;
  _habits[i] = _habits[i].toggled(day);
  notifyListeners();
}
```

تطلب الشاشة منه `habits` وتمرر إليه ما يفعله الناس. هذا هو الاتصال كله.

## اسأل عن الاسم

يحتاج الحوار الذي فيه حقل نص إلى متحكم، ويحتاج المتحكم إلى `dispose`. لذلك يحصل الحوار على `StatefulWidget` خاص به، ويجيب بواسطة `Navigator.pop(context, _name.text)`:

```dart
final name = await showDialog<String>(
  context: context,
  builder: (context) => const NameDialog(),
);
if (name != null) list.add(name);
```

ترفض `add` نفسها الأسماء الفارغة. مكان قاعدة كهذه هو النموذج، لتسري على كل شاشة تضيف عادة يومًا ما.

@exercise screen

:::tip عندما تعلق
افعل شيئًا واحدًا في كل مرة. اعرض الأسماء أولًا في `ListView` واضغط تشغيل. ثم علامة الصح، ثم العدد، ثم الحوار. أربع خطوات صغيرة أسرع من خطوة كبيرة.
:::

## على حاسوبك

```text
lib/
  main.dart
  domain/habit.dart
  ui/habit_list.dart
  ui/habits_screen.dart
  ui/name_dialog.dart
```

انقل كل صنف إلى ملفه ودع المحرر يضيف الاستيرادات: ضع المؤشر على الاسم الأحمر واضغط <kbd>Ctrl</kbd> <kbd>.</kbd> أو <kbd>⌘</kbd> <kbd>.</kbd> على Mac.
