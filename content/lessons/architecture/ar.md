---
title: بنية تطبيق حقيقي
summary: ثلاث طبقات واتجاه واحد ومجلدات تجد طريقك فيها.
minutes: 10
---
مع 300 سطر يكفي ملف واحد. ومع 3000 سطر تحتاج إلى ترتيب. يقترح دليل البنية الرسمي لـ Flutter هذا الترتيب:

| الطبقة | تحتوي على | تعرف |
|---|---|---|
| **العرض** (View) | عناصر شاشة واحدة | نموذج العرض الخاص بها |
| **نموذج العرض** (View model) | حالة تلك الشاشة وما تفعله أزرارها | المستودعات |
| **المستودع** (Repository) | الحقيقة عن نوع واحد من البيانات | الخدمات |
| **الخدمة** (Service) | صنف رقيق لكل مصدر خارجي: API أو قاعدة بيانات | لا شيء من كودك |

**تصعد البيانات إلى الشاشة وتنزل الأوامر إلى المصدر.** لا يستدعي العرض خدمة أبدًا، ولا يستورد المستودع عنصر واجهة أبدًا.

@run layers.dart

تتبّع ضغطة واحدة على الزر: العرض ← نموذج العرض ← المستودع ← الخدمة، ثم الصعود من جديد عبر `notifyListeners`.

## تمرير الأجزاء

يستلم `TasksViewModel(this._repository)` المستودع ولا ينشئه. يسمى هذا **حقن الاعتماديات** (dependency injection)، وهو مجرد معامل في المُنشئ. والفائدة أن الاختبار يستطيع تمرير مستودع وهمي.

تُجمع كل الأجزاء في مكان واحد هو عادة `main`:

```dart
void main() {
  final service = TaskService(http.Client());
  final repository = TaskRepository(service);
  runApp(MyApp(repository: repository));
}
```

## المجلدات

رتّب حسب الميزة ليكون ما يتغير معًا موجودًا معًا:

```text
lib/
  main.dart
  data/
    task_repository.dart
    task_service.dart
  domain/
    task.dart
  ui/
    core/          theme and shared widgets
    tasks/
      tasks_screen.dart
      tasks_view_model.dart
    settings/
test/
```

## حالات بلا تناقض

تسمح ثلاثة حقول `isLoading` و`error` و`data` بحالات لا معنى لها، مثل التحميل والفشل في الوقت نفسه. أما الصنف المختوم (sealed) فيسمح بالحالات الموجودة فعلًا فقط، ويتأكد `switch` من أنك ترسم كل واحدة منها:

```dart
sealed class LoadState<T> {}
class Loading<T> extends LoadState<T> {}
class Failed<T> extends LoadState<T> { Failed(this.message); final String message; }
class Ready<T> extends LoadState<T> { Ready(this.value); final T value; }
```

:::tip انمُ إليها تدريجيًا
لا تبدأ بأربع طبقات لقائمة مهام. ابدأ بعرض ونموذج عرض، وأضف مستودعًا عندما تحفظ البيانات، وخدمة عندما يظهر مصدر ثانٍ.
:::

@exercise vm
