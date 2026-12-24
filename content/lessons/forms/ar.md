---
title: حقول النص والنماذج
summary: اقرأ ما يكتبه الناس وتحقق منه، وأخبرهم بلطف بما يجب تصحيحه.
minutes: 10
---
مع حقل واحد اقرأ القيمة أثناء تغيرها:

```dart
TextField(
  decoration: const InputDecoration(labelText: 'Search'),
  onChanged: (text) => setState(() => _query = text),
)
```

لقراءة النص أو تغييره أو مسحه في أي لحظة استخدم **متحكمًا** (controller). أنشئه مرة واحدة وتخلص منه في النهاية:

```dart
final _name = TextEditingController();

_name.text        // read
_name.clear();    // empty
```

## نموذج من عدة حقول

يفحص `Form` كل حقوله معًا:

@run signup.dart

اضغط الزر والحقول فارغة، ثم املأها.

- يعيد كل `validator` رسالة، أو `null` إن كان كل شيء سليمًا.
- يشغّلها كلها `_form.currentState!.validate()` ويعرض الرسائل ويجيب بـ `true` أو `false`. استخدام `!` آمن هنا لأن النموذج موجود على الشاشة.
- ‏`GlobalKey<FormState>` هو المقبض الذي يصل به الزر إلى النموذج.

## اجعل الكتابة مريحة

| الإعداد | الأثر |
|---|---|
| `keyboardType: TextInputType.emailAddress` | تعرض لوحة المفاتيح `@` |
| `textInputAction: TextInputAction.next` | ينتقل Enter إلى الحقل التالي |
| `obscureText: true` | يخفي كلمة المرور |
| `autofillHints: [AutofillHints.email]` | يعرض الهاتف ملء الحقل |
| `autovalidateMode: AutovalidateMode.onUserInteraction` | تتحدث الرسائل أثناء الكتابة |

الرسالة الجيدة تقول ما يجب فعله: «اكتب عنوانًا مثل name@mail.com» لا «إدخال غير صالح». وتحقق مرة أخرى على الخادم، فكل ما يعمل على الهاتف يستطيع صاحبه تغييره.

:::warn لوحة المفاتيح تغطي نصف الشاشة
ضع النموذج داخل `ListView` أو `SingleChildScrollView`، وإلا ظهر خطأ تجاوز المساحة فور فتح لوحة المفاتيح.
:::

@exercise search
