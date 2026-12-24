---
title: Packages
summary: Use other people’s work, and choose it with care.
minutes: 8
---
[pub.dev](https://pub.dev) holds the packages of the Dart and Flutter world: networking, maps, charts, payments. Adding one takes a line:

```bash
flutter pub add http
```

This writes it into `pubspec.yaml` and downloads it. Then import it:

```dart
import 'package:http/http.dart' as http;
```

`as http` puts everything behind a prefix, so its `get` cannot collide with another one.

## Choose well

Every package is code by a stranger that runs in your app. Spend two minutes on its page:

| Look at | Good sign |
|---|---|
| Publisher | A verified one, with a blue tick, such as `flutter.dev` or `dart.dev` |
| Last release | Within the last year |
| Platforms | All the ones you build for |
| Pub points | Near the maximum |
| Open issues | Somebody answers them |

Then ask: *can I write this myself in twenty lines?* If so, do it. Every package can break, stop, or block your next Flutter upgrade.

## Good first choices

| Need | Package |
|---|---|
| HTTP | `http`, or `dio` for uploads and retries |
| Small settings | `shared_preferences` |
| A database on the device | `drift` or `sqflite` |
| Links between screens | `go_router` |
| Shared state | `provider`, `flutter_riverpod` or `flutter_bloc` |
| Dates, numbers, languages | `intl` |
| Open a web page or mail | `url_launcher` |
| Fake objects in tests | `mocktail` |

## Versions

`^1.7.0` accepts everything from 1.7.0 up to, but not including, 2.0.0. A first number that changes means “this may break your code”. `pubspec.lock` records what you really got. Commit it, so that every computer builds the same app.

```bash
flutter pub outdated
```

```bash
flutter pub upgrade
```

`version solving failed` means that two packages want different versions of a third. Update both, starting with the older one.

:::warn MissingPluginException
A package with native code was added while the app was running. Stop the app and start it again. Hot reload does not install native code.
:::

## Images and fonts of your own

They are not packages, but they are listed in the same file:

```yaml
flutter:
  assets:
    - assets/images/
  fonts:
    - family: Cairo
      fonts:
        - asset: assets/fonts/Cairo-Regular.ttf
```

```dart
Image.asset('assets/images/logo.png')
```

`Unable to load asset` is nearly always a spelling mistake, a wrong indent in the file, or a missing restart.
