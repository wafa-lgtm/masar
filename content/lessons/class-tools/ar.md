---
title: الـ enum والـ mixin والأنواع العامة
summary: أدوات الأصناف التي ستقابلها في كل مشروع Flutter.
minutes: 9
---
## ‏enum: مجموعة خيارات ثابتة

```dart
enum Status { waiting, running, done }
```

لا يمكن لقيمة `Status` أن تكون إلا واحدة من الثلاث. قارن ذلك بالنص: `'runing'` نص صالح وخطأ لا يلاحظه أحد.

ويمكن للـ enum أن يحمل بيانات:

@run enums.dart

عندما يعرف Dart النوع مسبقًا يمكنك حذف الاسم والبدء بنقطة:

```dart
Status s = .running;                 // Status.running
Column(crossAxisAlignment: .start)   // CrossAxisAlignment.start
```

يسمى هذا **الاختصار بالنقطة** (dot shorthand) وهو متاح منذ Dart 3.10، ويكثر في كود Flutter الجديد.

## الأصناف المجردة: وعد

```dart
abstract interface class NoteStore {
  Future<List<String>> load();
  Future<void> save(List<String> notes);
}

class MemoryStore implements NoteStore {
  List<String> _notes = [];
  @override
  Future<List<String>> load() async => _notes;
  @override
  Future<void> save(List<String> notes) async => _notes = notes;
}
```

يقول `NoteStore` *ماذا* يستطيع المخزن أن يفعل، ويقرر كل صنف يستخدم `implements` *كيف* يفعله. وبقية تطبيقك لا تعرف إلا `NoteStore`، فتستطيع استخدام قاعدة بيانات حقيقية في التطبيق و`MemoryStore` في الاختبارات.

## ‏mixin: أضف قدرة

```dart
mixin Loggable {
  void log(String text) => print('[$runtimeType] $text');
}

class Cart with Loggable {}
```

ستكتب القليل منها، لكنك ستستخدم واحدًا كثيرًا: ‏`with SingleTickerProviderStateMixin` للحركات.

## الأنواع العامة: نوع كمعامل

في `List<int>` و`Future<String>` و`State<HomePage>` نوع مكتوب داخل `< >`. ويمكنك فعل الشيء نفسه:

```dart
class Cache<T> {
  T? _value;
  T get(T Function() make) => _value ??= make();
}

final name = Cache<String>();
```

يمثّل `T` أي نوع يختاره مستخدم الصنف، ثم يتحقق المترجم منه في كل مكان.

## الإضافات: دوال جديدة لأنواع قديمة

```dart
extension Money on num {
  String get asPrice => '\$${toStringAsFixed(2)}';
}

print(3.5.asPrice); // $3.50
```

@exercise levels
