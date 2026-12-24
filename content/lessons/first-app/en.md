---
title: Your first app, right here
summary: Change real code, watch the app update, break it, and read the error.
minutes: 10
---
You don’t need to install anything yet. The box below is a real editor with the real Flutter compiler. The first run downloads it once; after that it is quick.

@run hello.dart

Press **Run**. When the app appears, change `'Hello'` to your own name and press **Hot reload** (or Ctrl+Enter). The app updates without starting again.

## What each part does

```dart
import 'package:material_ui/material_ui.dart';
```
Brings in Google’s Material design: `Scaffold`, `Text`, buttons, icons and colours.

```dart
void main() {
  runApp(const MyApp());
}
```
Every Dart program starts at `main`. `runApp` takes one widget and fills the screen with it.

```dart
class MyApp extends StatelessWidget {
  Widget build(BuildContext context) {
    return MaterialApp( … );
  }
}
```
A **widget** is a description of a piece of the screen. `build` returns that description. Here, widgets sit inside widgets: `MaterialApp` holds a `Scaffold`, which holds a `Center`, which holds a `Column`, which holds two texts and a button.

```text
MaterialApp
└─ Scaffold
   └─ Center
      └─ Column
         ├─ Text
         ├─ Text
         └─ FilledButton
```

This is called the **widget tree**. Most of Flutter work is shaping that tree.

## Break it on purpose

Errors are normal. You will see hundreds, so meet the first one now.

1. Delete the `)` at the end of the line `Text('Hello', …),` and press **Run**.
2. Read the first problem. It has a **line number** and a **message**, and the coach explains it in plain words.
3. Fix it and run again.

:::tip One missing bracket, many errors
A missing bracket confuses the compiler for the rest of the file. Always fix the **first** error, then look again. The others often disappear.
:::

## Useful keys in this editor

| Keys | What they do |
|---|---|
| Ctrl+Enter | Run, or hot reload if the app is running |
| Ctrl+S | Format the code neatly |
| Ctrl+Space | Suggest names |
| Pointer over a name | Show its documentation |

On a Mac, use ⌘ in place of Ctrl for the first two.

@exercise greeting

You just used the same loop that every Flutter developer uses all day: change, reload, look.
