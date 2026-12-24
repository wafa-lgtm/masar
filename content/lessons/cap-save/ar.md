---
title: الحفظ
summary: احتفظ بكل شيء للغد، واصمد أمام البيانات التالفة.
minutes: 10
---
قاعدة البيانات أكثر من اللازم لبضع عشرات من العادات. تصبح القائمة كلها نص JSON واحدًا في `shared_preferences`.

```json
[{"id":"7","name":"Walk","done":["2026-12-23","2026-12-24"]}]
```

## صنفان صغيران

- يستطيع `TextStore` قراءة نص واحد وكتابته، ولا يعرف شيئًا عن العادات.
- يحول `HabitRepository` العادات إلى نص وبالعكس، ولا يعرف إلى أين يذهب النص.

في هذه الصفحة يذهب النص إلى الذاكرة. وعلى حاسوبك تكتب `TextStore` ثانيًا ولا يتغير شيء آخر:

```bash
flutter pub add shared_preferences
```

```dart
class PreferencesStore implements TextStore {
  final _prefs = SharedPreferencesAsync();

  @override
  Future<String?> read() => _prefs.getString('habits');

  @override
  Future<void> write(String text) => _prefs.setString('habits', text);
}
```

## توقع الأسوأ

في المرة الأولى لا يوجد نص. وقد يتلف النص يومًا لأن بطارية الهاتف نفدت أثناء الكتابة. ويجب ألا يمنع أي منهما التطبيق من البدء.

@exercise repo

## حمّل قبل الصورة الأولى

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final list = HabitList(HabitRepository(PreferencesStore()));
  await list.open();
  runApp(HabitsApp(list: list));
}
```

تحتاج إلى `ensureInitialized` عندما تستخدم الإضافات قبل `runApp`، وبدونها تحصل على `Binding has not yet been initialized`.

يحفظ `HabitList` الآن بعد كل تغيير، وتفعل ذلك دالة خاصة واحدة للجميع:

```dart
void _changed() {
  notifyListeners();
  _repository.save(_habits);
}
```

تتغير الشاشة فورًا ولا تنتظر التخزين. هذا مناسب لنص صغير. أما الحفظ على خادم فقد يفشل، ويجب أن تستطيع الشاشة قول ذلك.
