---
title: عندما يحدث خطأ
summary: ارمِ الخطأ والتقطه، وقرر ما يجب أن يراه المستخدم.
minutes: 8
---
بعض المشكلات خارج سيطرتك: لا توجد شبكة، أو ملف تالف، أو مستخدم يكتب حروفًا في حقل أرقام. يبلّغ Dart عنها **برمي** خطأ (throw). وإن لم يلتقطه أحد توقف العمل الجاري.

@run catch.dart

تتبّعه خطوة خطوة وراقب إلى أين يقفز البرنامج عندما تفشل `int.parse`.

## الأجزاء

```dart
try {
  await upload(file);
} on SocketException {
  show('No connection');
} on FormatException catch (e) {
  show('Bad file: ${e.message}');
} finally {
  hideSpinner(); // always runs
}
```

- ‏`on Type` تلتقط نوعًا واحدًا فقط. أضف `catch (e)` عندما تحتاج إلى التفاصيل.
- ‏`finally` تُنفَّذ في كل الأحوال، حتى بعد `return`.
- ‏`rethrow` تمرر الخطأ نفسه بعد أن تسجّله.

## ‏Exception أم Error؟

| | المعنى | ماذا تفعل |
|---|---|---|
| ‏`Exception` مثل `FormatException` | حدث شيء في العالم الخارجي عليك توقعه | التقطه وأخبر المستخدم |
| ‏`Error` مثل `RangeError` و`TypeError` | **في كودك خطأ** | لا تلتقطه. أصلح الكود |

:::warn لا تكتب catch فارغة أبدًا
```dart
try {
  save();
} catch (_) {}
```
سيفقد التطبيق البيانات بصمت وستبحث لساعات. إن كنت تريد فعلًا تجاهل خطأ فاكتب تعليقًا يوضح السبب، واطبعه على الأقل.
:::

## اصنع نوعك الخاص

```dart
class NotEnoughMoney implements Exception {
  final double missing;
  NotEnoughMoney(this.missing);
  @override
  String toString() => 'You need $missing more';
}

if (price > balance) throw NotEnoughMoney(price - balance);
```

## أحيانًا تكون القيمة أفضل

إن كان الفشل أمرًا *عاديًا* فلا ترمِ خطأ. تعيد `int.tryParse` قيمة null، ويجبر الصنف المغلق `sealed class Result` من درس الأنماط المستدعي على التعامل مع النتيجتين. احتفظ بالاستثناءات لما هو غير معتاد.

@exercise withdraw
