---
title: What Flutter is
summary: One code base, drawn the same way on phones, desktops and the web.
minutes: 6
---
Flutter is a free toolkit from Google for building apps. You write one program in the **Dart** language, and Flutter turns it into an app for Android, iPhone, Windows, macOS, Linux or a web page.

You can see one right now. Press **Run**, then press the round button in the preview.

@run counter.dart

That is a complete app. By the end of this course you will be able to read every line of it, and then write a much larger one.

## How it works

Most toolkits ask the operating system for its buttons and text boxes. Flutter does not. It asks for one empty surface and **draws everything itself**, the way a game does.

| Layer | What it does | Written in |
|---|---|---|
| Your app | Screens and logic | Dart |
| Framework | Buttons, lists, layout, animation | Dart |
| Engine | Draws pixels (Impeller), text, input | C++ |
| Embedder | The window, the keyboard, the app lifecycle | Kotlin, Swift, C++ … |

Two things follow from this:

- Your app looks the same everywhere, and you have full control over every pixel.
- It does not turn into the system’s look by itself. You choose a design: **Material** (from Google), **Cupertino** (from Apple), or your own.

## The one idea to remember

In Flutter you don’t tell the screen how to change. You describe **what the screen looks like for the current data**, and Flutter works out the difference.

```text
screen = build(state)
```

In the app above, `count` is the state. When it changes, `build` runs again and returns a new description. This style is called *declarative*. React, SwiftUI and Jetpack Compose work the same way, so what you learn here travels.

## When to choose it

Flutter is a strong choice when you want the same app on two or more systems, a custom design, or a small team.

Look elsewhere when:

- you are making a **content website** such as a blog or a shop, because search engines read HTML and Flutter draws pixels;
- the app is mostly about **one system’s newest feature**, such as watch faces or home screen widgets;
- the download must be **very small**. A simple Flutter app starts at several megabytes.

The [Other languages](#/languages) page shows what people use on each system.

:::note Which version is this course for?
Flutter 3.50 with Dart 3.14, the versions of late 2026. The compiler inside these pages is the same version. Older tutorials import `package:flutter/material.dart`; new projects use `package:material_ui/material_ui.dart` instead.
:::
