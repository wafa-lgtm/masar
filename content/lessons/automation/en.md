---
title: Let machines do it
summary: Tests with every push, and publishing at the press of a button.
minutes: 9
---
“It works on my computer” is not enough. With **CI** (continuous integration), a clean computer in the cloud checks every change. With **CD** (continuous delivery), it also publishes.

## Check every push

GitHub runs what lies in `.github/workflows/`. Save this as `check.yml`:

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

A green tick or a red cross now stands next to each commit. Click the cross to read the log: it is the same output you know from your terminal.

## Publish to GitHub Pages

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

Once, in the repository’s settings under **Pages**, choose *GitHub Actions* as the source.

## A build for each system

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

That is how you get a Mac app without a Mac. Public repositories run for free. Private ones have a monthly allowance, and Mac minutes use it up fastest.

## Secrets

Keys and passwords go under **Settings → Secrets and variables → Actions**, never in the file. In the workflow, read them with `${{ secrets.STORE_PASSWORD }}`. GitHub hides them in the log.

## Other helpers

- **Codemagic** is made for Flutter. It signs apps and uploads them to the stores.
- **fastlane** automates screenshots, signing and uploads, on your computer or in CI.
- **Shorebird** sends small fixes in Dart code to installed apps, without a new store release.

## After the release

The work goes on. Collect crash reports with **Firebase Crashlytics** or **Sentry**, and hook them up in `main`:

```dart
FlutterError.onError = (details) => report(details.exception, details.stack);
PlatformDispatcher.instance.onError = (error, stack) {
  report(error, stack);
  return true;
};
```

The first line catches errors inside Flutter, the second all others.
