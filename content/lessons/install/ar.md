---
title: تثبيت Flutter
summary: جهّز حاسوبك، خطوة وتحقّق في كل مرة.
minutes: 15
---
يمكنك متابعة معظم الدورة داخل الصفحة. ثبّت Flutter عندما تريد تشغيل تطبيقاتك على هاتف حقيقي أو حفظها على جهازك. خصّص نحو ساعة، معظمها تنزيلات.

## 1. جهّز الحاسوب

:::os windows
تحتاج إلى Windows 10 أو 11 ونحو 10 غيغابايت من المساحة.

1. ثبّت [Git for Windows](https://gitforwindows.org).
2. ثبّت [Visual Studio Code](https://code.visualstudio.com).

اختر لـ Flutter مجلدًا لا يحتوي مساره على مسافات أو رموز خاصة أو حروف عربية، وليس داخل `C:\Program Files`. المجلد `C:\Users\you\develop` مكان مناسب.
:::
:::os macos
تحتاج إلى إصدار حديث من macOS. افتح **Terminal** وثبّت أدوات سطر الأوامر من Apple، وفيها Git:

```bash
xcode-select --install
```

ثم ثبّت [Visual Studio Code](https://code.visualstudio.com).
:::
:::os linux
على Debian أو Ubuntu ثبّت الأدوات التي يستدعيها Flutter:

```bash
sudo apt-get update && sudo apt-get install -y curl git unzip xz-utils zip libglu1-mesa
```

ثم ثبّت [Visual Studio Code](https://code.visualstudio.com).
:::
:::os chromeos
فعّل **بيئة تطوير Linux** من إعدادات ChromeOS، وافتح الطرفية الخاصة بها ونفّذ:

```bash
sudo apt-get update && sudo apt-get install -y curl git unzip xz-utils zip libglu1-mesa
```

ثم ثبّت نسخة Linux من [Visual Studio Code](https://code.visualstudio.com).
:::

## 2. ثبّت Flutter SDK

أسهل طريقة أن تترك المهمة لـ VS Code.

1. في VS Code افتح **Extensions** وابحث عن **Flutter** وثبّتها. ستُثبَّت معها إضافة Dart.
2. افتح لوحة الأوامر بالمفاتيح Ctrl+Shift+P (أو ⌘⇧P على Mac) واختر **Flutter: New Project**.
3. عندما يخبرك أنه لا يجد الـ SDK، اختر **Download SDK** وحدد المجلد وانتظر.
4. اختر **Add SDK to PATH**.
5. أغلق كل نوافذ الطرفية وافتح نافذة جديدة، فالنوافذ القديمة لا تعرف المسار الجديد.

:::deep من دون VS Code
نزّل الملف المضغوط لنظامك من [صفحة التثبيت اليدوي](https://docs.flutter.dev/install/manual)، وفك ضغطه في مجلدك، ثم أضف مجلد `bin` إلى `PATH` بنفسك. على macOS وLinux هذا سطر واحد في نهاية `~/.zshrc` أو `~/.bashrc`:

```bash
export PATH="$HOME/develop/flutter/bin:$PATH"
```
:::

## 3. اسأل الطبيب

```bash
flutter doctor
```

يعرض الأمر `flutter doctor` ما يعمل وما ينقص.

```text
[✓] Flutter (Channel stable, 3.50.4, …)
[✗] Android toolchain - develop for Android devices
    ✗ Unable to locate Android SDK.
[✓] Chrome - develop for the web
[✓] Connected device (1 available)
```

**لا تحتاج إلى أن تكون كل الأسطر خضراء.** تحتاج فقط إلى الأسطر الخاصة بالأنظمة التي تبني لها. بوجود Flutter وChrome وحدهما يمكنك بناء تطبيقات ويب. ويعطيك `flutter doctor -v` التفاصيل كاملة.

## 4. أضف منصة

:::os android
يعمل على Windows وmacOS وLinux وChromeOS.

1. ثبّت [Android Studio](https://developer.android.com/studio) وافتحه مرة واحدة. ينزّل معالج التشغيل الأول Android SDK.
2. في **SDK Manager ← SDK Tools** فعّل **Android SDK Command-line Tools**.
3. اقبل التراخيص:

```bash
flutter doctor --android-licenses
```

**على هاتف حقيقي:** افتح الإعدادات ← حول الهاتف، واضغط على **رقم الإصدار (Build number)** سبع مرات، ثم فعّل **تصحيح أخطاء USB** من خيارات المطوّرين. صِل الهاتف واقبل السؤال الذي يظهر على شاشته.

**على محاكٍ:** في Android Studio افتح **Device Manager** وأنشئ هاتفًا وشغّله.
:::
:::os ios
يحتاج إلى جهاز Mac.

1. ثبّت **Xcode** من App Store. حجمه كبير.
2. وجّه الأدوات إليه واقبل الترخيص:

```bash
sudo sh -c 'xcode-select -s /Applications/Xcode.app/Contents/Developer && xcodebuild -runFirstLaunch'
```

```bash
sudo xcodebuild -license
```

```bash
xcodebuild -downloadPlatform iOS
```

3. افتح Simulator، أو صِل iPhone وفعّل **Developer Mode** من الإعدادات ← الخصوصية والأمن.

ليس لديك Mac؟ يمكنك بناء كل ما في هذه الدورة لـ Android والويب، ثم تترك لخدمة بناء سحابية إنشاء نسخة iPhone لاحقًا.
:::
:::os windows
لتطبيقات سطح مكتب Windows، ثبّت [Visual Studio](https://visualstudio.microsoft.com) (وليس VS Code) مع الحزمة **Desktop development with C++**.
:::
:::os linux
لتطبيقات سطح مكتب Linux:

```bash
sudo apt-get install -y clang cmake ninja-build pkg-config libgtk-3-dev libstdc++-12-dev
```
:::
:::os web
ثبّت Google Chrome. هذا كل شيء.
:::

نفّذ `flutter doctor` مرة أخرى، ثم انظر إلى الأجهزة التي يمكنك التشغيل عليها:

```bash
flutter devices
```

## عندما يفشل شيء

| ما تراه | السبب | الحل |
|---|---|---|
| `flutter: command not found` أو `not recognized` | الطرفية لا تعرف المجلد | افتح طرفية جديدة. إن استمر فأضف `bin` إلى `PATH` |
| `cmdline-tools component is missing` | أداة Android غير مفعّلة | SDK Manager ← SDK Tools ← Command-line Tools |
| `Android license status unknown` | لم تُقبل التراخيص | `flutter doctor --android-licenses` |
| الهاتف غير موجود في `flutter devices` | السلك، أو تصحيح USB مغلق | جرّب سلكًا آخر ثم اقبل السؤال على الهاتف |

:::warn لا تشغّل Flutter باستخدام sudo أو كمدير
سينشئ ملفات لا تستطيع تعديلها لاحقًا بحسابك، ثم تظهر أخطاء غريبة.
:::
