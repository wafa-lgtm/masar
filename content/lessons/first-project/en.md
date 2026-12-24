---
title: Your first project
summary: Create it, run it on a device, and learn which files matter.
minutes: 10
---
## Create and run

```bash
flutter create my_first_app
```

```bash
cd my_first_app
```

```bash
flutter run
```

Names use small letters, digits and underscores: `my_first_app`, not `My-First-App`. If several devices are connected, `flutter run` asks which one. You can also say it:

```bash
flutter run -d chrome
```

The first build for a device takes minutes, because it also builds the Android or Apple shell. The next ones take seconds.

In VS Code: open the folder, choose the device in the bottom bar, and press **F5**.

:::tip Less to read
`flutter create -e my_first_app` makes the smallest possible app, with no comments and no counter.
:::

## The files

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

You will spend 95% of your time in `lib/` and `pubspec.yaml`. You open the platform folders for a few things only: the app icon, the name under the icon, permissions such as the camera, and signing for the stores.

## pubspec.yaml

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

- `version: 1.0.0+1` has two parts. People see `1.0.0`. The stores count `1`, which must grow with every upload.
- `dependencies` are packages your app needs. `dev_dependencies` are only for you, the developer.
- `^1.14.0` means “1.14.0 or newer, but below 2.0.0”.
- **Indentation is part of the meaning in YAML.** Use two spaces, never tabs. A wrong indent is the most common beginner error in this file.

After you edit it, fetch the packages (VS Code does this when you save):

```bash
flutter pub get
```

## Old and new imports

Most tutorials start with this line:

```dart
import 'package:flutter/material.dart';
```

Since Flutter 3.50 that library is deprecated, and Material lives in its own package:

```dart
import 'package:material_ui/material_ui.dart';
```

The widgets have the same names. Use **one** of the two in your whole project. A `Scaffold` from the old library and a `TextField` from the new one don’t recognise each other, and you get `No Material widget found`. To move an old project:

```bash
flutter pub add material_ui
```

```bash
dart fix --apply --code=migrate_design_widgets
```
