---
title: ‏Windows وLinux
summary: برامج سطح مكتب حقيقية من الكود نفسه، وكيف توزعها.
minutes: 7
---
:::os windows
تحتاج إلى Visual Studio مع حزمة العمل **Desktop development with C++**. وهو ليس VS Code.
:::

:::os linux
تحتاج إلى بعض الحزم: `sudo apt-get install clang cmake ninja-build pkg-config libgtk-3-dev libstdc++-12-dev`
:::

يبني كل نظام **لنفسه فقط**: تطبيقات Windows على Windows وتطبيقات Linux على Linux. وللبقية استخدم جهازًا في السحابة كما يبيّن الدرس التالي.

## ‏Windows

```bash
flutter build windows
```

البرنامج في `build/windows/x64/runner/Release/`. لا يعمل ملف `.exe` وحده، فهو يحتاج إلى ملفات `.dll` ومجلد `data` بجانبه. وزّع **المجلد كله**.

| الطريقة | كيف |
|---|---|
| سريعة | اضغط المجلد في ملف zip. سيحذّر SmartScreen الناس لأنه غير موقّع |
| مثبّت | يصنع Inno Setup المجاني ملف `setup.exe` |
| ‏Microsoft Store | حزمة `msix` بالأمر `dart run msix:create`. يوقّعه المتجر نيابة عنك، والتسجيل مجاني للأفراد |

تنقص بعض الحواسيب ملفات Visual C++ فتظهر رسالة عن غياب `VCRUNTIME140.dll`. يستطيع المثبّت أو MSIX إحضارها معه.

## ‏Linux

```bash
flutter build linux
```

تجده في `build/linux/x64/release/bundle/` وهو أيضًا مجلد كامل. وزّعه كملف `.tar.gz`، أو كحزمة تعمل على توزيعات كثيرة: **Snap** (يصفها دليل Flutter الرسمي) أو **Flatpak** أو **AppImage**.

ابنِ على **أقدم** نظام تريد دعمه، فالبرنامج المبني على نظام جديد كثيرًا ما يرفض العمل على نظام أقدم مع رسالة عن `GLIBC`.

## النافذة ليست هاتفًا

- حدد أصغر حجم للنافذة وحجمها الأول بواسطة حزمة `window_manager`.
- أضف اختصارات لوحة المفاتيح:

```dart
CallbackShortcuts(
  bindings: {
    const SingleActivator(LogicalKeyboardKey.keyS, control: true): _save,
  },
  child: Focus(autofocus: true, child: page),
)
```

- أظهر ما تستطيع الفأرة فعله: ألوان عند المرور، وتلميحات، وقائمة عند النقر بالزر الأيمن، وأشرطة تمرير ظاهرة.
- دع الناس يحددون النص بوضع `SelectionArea` حول الصفحة.
- تأكد أن الإضافة (plugin) تدعم سطح المكتب **قبل** أن تعتمد عليها، فكثير منها مصنوع للهواتف فقط.
