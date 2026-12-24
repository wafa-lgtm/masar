---
title: دع الآلات تقوم بالعمل
summary: اختبارات مع كل push ونشر بضغطة زر.
minutes: 9
---
عبارة «يعمل على حاسوبي» لا تكفي. مع **CI** (التكامل المستمر) يفحص حاسوب نظيف في السحابة كل تغيير، ومع **CD** (التسليم المستمر) ينشره أيضًا.

## افحص كل push

تنفذ GitHub ما يوجد في `.github/workflows/`. احفظ هذا باسم `check.yml`:

```yaml
name: Check
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: subosito/flutter-action@v2
        with:
          channel: stable
          cache: true
      - run: flutter pub get
      - run: dart format --output=none --set-exit-if-changed .
      - run: flutter analyze
      - run: flutter test
```

تظهر الآن بجانب كل commit علامة خضراء أو إشارة خطأ حمراء. انقر الحمراء لقراءة السجل، وهو نفس ما تعرفه من الطرفية.

## انشر على GitHub Pages

```yaml
name: Publish
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  web:
    runs-on: ubuntu-latest
    environment: github-pages
    steps:
      - uses: actions/checkout@v6
      - uses: subosito/flutter-action@v2
        with: { channel: stable, cache: true }
      - run: flutter test
      - run: flutter build web --base-href /${{ github.event.repository.name }}/ --web-content-hash
      - uses: actions/upload-pages-artifact@v5
        with: { path: build/web }
      - uses: actions/deploy-pages@v5
```

مرة واحدة فقط، اختر *GitHub Actions* مصدرًا في إعدادات المستودع تحت **Pages**.

## بناء لكل نظام

```yaml
strategy:
  matrix:
    include:
      - { os: ubuntu-latest, target: apk }
      - { os: windows-latest, target: windows }
      - { os: macos-latest, target: macos }
runs-on: ${{ matrix.os }}
steps:
  - uses: actions/checkout@v6
  - uses: subosito/flutter-action@v2
  - run: flutter build ${{ matrix.target }}
```

هكذا تحصل على تطبيق Mac دون أن تملك Mac. تعمل المستودعات العامة مجانًا، وللخاصة رصيد شهري تستهلكه دقائق Mac أسرع من غيرها.

## الأسرار

توضع المفاتيح وكلمات المرور في **Settings ثم Secrets and variables ثم Actions** ولا توضع أبدًا في الملف. وتقرؤها في سير العمل بواسطة `${{ secrets.STORE_PASSWORD }}`، وتخفيها GitHub في السجل.

## مساعدون آخرون

- ‏**Codemagic** مصنوع من أجل Flutter، يوقّع التطبيقات ويرفعها إلى المتاجر.
- ‏**fastlane** يؤتمت لقطات الشاشة والتوقيع والرفع على حاسوبك أو في CI.
- ‏**Shorebird** يرسل إصلاحات صغيرة في كود Dart إلى التطبيقات المثبتة دون إصدار جديد في المتجر.

## بعد الإصدار

يستمر العمل. اجمع تقارير الأعطال بواسطة **Firebase Crashlytics** أو **Sentry** واربطها في `main`:

```dart
FlutterError.onError = (details) => report(details.exception, details.stack);
PlatformDispatcher.instance.onError = (error, stack) {
  report(error, stack);
  return true;
};
```

يلتقط السطر الأول الأخطاء داخل Flutter، والثاني كل ما عداها.
