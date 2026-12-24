---
title: What happens when you compile
summary: One codebase, several compilers, three build modes.
minutes: 9
---
You know the word compiler from computer science: it turns source code into something a machine can run. Dart has **several**, and Flutter picks the right one for each situation.

| Situation | Compiler | Result |
|---|---|---|
| Debug on phone and desktop | **JIT**, just in time | Compiled while running. This makes hot reload possible |
| Release on phone and desktop | **AOT**, ahead of time | Machine code for ARM or x64. Starts at once |
| Debug on the web | `dartdevc` | JavaScript, one file per library |
| Release on the web | `dart2js` | Small, optimised JavaScript |
| Release on the web with `--wasm` | `dart2wasm` | WebAssembly, plus JavaScript for browsers that can’t use it |

This website uses the same trick: the compiler is itself a program that runs in your browser.

## On the way

1. The **front end** reads your Dart code, checks types and reports errors.
2. **Tree shaking** throws away all code that nobody calls. Unused icons go too.
3. The **back end** makes machine code, JavaScript or WebAssembly.
4. The **build tool of the system** packs it up with your pictures: Gradle for Android, Xcode for Apple, Visual Studio’s tools for Windows, CMake and Ninja for Linux.

An error may come from any of these steps, so look at who is speaking. `lib/main.dart:12:8: Error` is Dart. `FAILURE: Build failed with an exception` is Gradle. `error: ... (in target 'Runner')` is Xcode.

## Three build modes

| | Debug | Profile | Release |
|---|---|---|---|
| Hot reload | yes | no | no |
| `assert` is checked | yes | no | no |
| Speed | slow | like release | fast |
| DevTools | all | performance tools | no |
| Runs on a simulator or emulator | yes | no | no |
| Command | `flutter run` | `flutter run --profile` | `flutter run --release` |

“It works in debug but not in release” usually has one of three causes: something important stands inside an `assert`, the `INTERNET` permission for Android is missing, or a time order that only worked because debug is slow.

@run modes.dart

## What is in the finished app?

Your compiled code, the Flutter **engine** (written in C++, with the renderer Impeller), your pictures and fonts, and a small native shell that opens a window and passes on touches. That is why even “Hello world” takes a few megabytes, and why it looks the same everywhere: Flutter draws every pixel itself.

## Settings from outside

```bash
flutter run --dart-define=API_URL=https://test.example.com
```

```dart
const apiUrl = String.fromEnvironment('API_URL', defaultValue: 'https://api.example.com');
```

So one codebase can talk to a test server or the real one. It is not a hiding place for secrets: the value ends up inside the app.
