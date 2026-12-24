---
title: مشروعك الأول
summary: أنشئه وشغّله على جهاز، واعرف الملفات المهمة.
minutes: 10
---
## الإنشاء والتشغيل

```bash
flutter create my_first_app
```

```bash
cd my_first_app
```

```bash
flutter run
```

تتكون الأسماء من حروف إنجليزية صغيرة وأرقام وشرطات سفلية: `my_first_app` وليس `My-First-App`. إذا كانت عدة أجهزة متصلة فسيسألك `flutter run` أيها تريد، أو حدده بنفسك:

```bash
flutter run -d chrome
```

يستغرق البناء الأول لأي جهاز دقائق لأنه يبني أيضًا غلاف Android أو Apple. أما ما بعده فثوانٍ.

في VS Code: افتح المجلد، واختر الجهاز من الشريط السفلي، واضغط **F5**.

:::tip كود أقل للقراءة
ينشئ الأمر `flutter create -e my_first_app` أصغر تطبيق ممكن، بلا تعليقات وبلا عدّاد.
:::

## الملفات

```text
my_first_app/
├─ lib/            your code. You live here
│  └─ main.dart    the program starts here
├─ test/           automatic tests
├─ pubspec.yaml    name, version, packages, images, fonts
├─ analysis_options.yaml   rules for warnings
├─ android/  ios/  web/  windows/  macos/  linux/
│                  the shell for each system
├─ pubspec.lock    exact package versions. Commit it
└─ build/  .dart_tool/     generated. Never edit, never commit
```

ستقضي 95% من وقتك في `lib/` و`pubspec.yaml`. أما مجلدات المنصات فتفتحها لأمور قليلة: أيقونة التطبيق، والاسم الظاهر تحتها، والأذونات مثل الكاميرا، والتوقيع من أجل المتاجر. ولا تعدّل `build/` و`.dart_tool/` أبدًا ولا ترفعهما إلى Git، فهما ملفات مولّدة.

## الملف pubspec.yaml

```yaml
name: my_first_app
description: "A new Flutter project."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: ^3.14.4

dependencies:
  flutter:
    sdk: flutter
  material_ui: ^1.14.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^6.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/images/
```

- يتكون `version: 1.0.0+1` من جزأين. يرى الناس `1.0.0`، بينما تعدّ المتاجر الرقم `1` الذي يجب أن يزيد مع كل رفع.
- `dependencies` هي الحزم التي يحتاجها تطبيقك، و`dev_dependencies` لك أنت المطوّر فقط.
- `^1.14.0` تعني «1.14.0 أو أحدث، ولكن أقل من 2.0.0».
- **المسافات البادئة جزء من المعنى في YAML.** استخدم مسافتين ولا تستخدم Tab أبدًا. المسافة الخاطئة هي أكثر أخطاء المبتدئين شيوعًا في هذا الملف.

بعد تعديله اجلب الحزم (يفعل VS Code ذلك عند الحفظ):

```bash
flutter pub get
```

## الاستيراد القديم والجديد

تبدأ معظم الدروس المنشورة بهذا السطر:

```dart
import 'package:flutter/material.dart';
```

منذ Flutter 3.50 أصبحت هذه المكتبة مهجورة (deprecated)، وانتقلت Material إلى حزمة مستقلة:

```dart
import 'package:material_ui/material_ui.dart';
```

للعناصر الأسماء نفسها. استخدم **واحدًا** منهما في المشروع كله. فالـ `Scaffold` من المكتبة القديمة والـ `TextField` من الجديدة لا يعرف أحدهما الآخر، وستحصل على `No Material widget found`. لنقل مشروع قديم:

```bash
flutter pub add material_ui
```

```bash
dart fix --apply --code=migrate_design_widgets
```
