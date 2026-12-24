---
title: Windows and Linux
summary: Real desktop programs from the same code, and how to hand them out.
minutes: 7
---
:::os windows
You need Visual Studio with the workload **Desktop development with C++**. That is not VS Code.
:::

:::os linux
You need a few packages: `sudo apt-get install clang cmake ninja-build pkg-config libgtk-3-dev libstdc++-12-dev`
:::

Each system builds **only for itself**: Windows apps on Windows, Linux apps on Linux. For the others, use a machine in the cloud, as the next lesson shows.

## Windows

```bash
flutter build windows
```

The program is in `build/windows/x64/runner/Release/`. The `.exe` does not run alone: it needs the `.dll` files and the `data` folder next to it. Hand out the **whole folder**.

| Way | How |
|---|---|
| Quick | Zip the folder. SmartScreen will warn people, because it is not signed |
| Installer | Inno Setup, free, makes a `setup.exe` |
| Microsoft Store | The package `msix`: `dart run msix:create`. The Store signs it for you, and registration is free for individuals |

A few computers lack the Visual C++ files, and the message is about a missing `VCRUNTIME140.dll`. An installer or MSIX can bring them along.

## Linux

```bash
flutter build linux
```

You find it in `build/linux/x64/release/bundle/`, again as a whole folder. Hand it out as a `.tar.gz`, or as a package that runs on many distributions: **Snap** (Flutter’s own guide describes this), **Flatpak** or **AppImage**.

Build on the **oldest** system you want to support. A program built on a new system often refuses to start on an older one, with a message about `GLIBC`.

## A window is not a phone

- Set the smallest and the first window size, with the package `window_manager`.
- Add keyboard shortcuts:

```dart
CallbackShortcuts(
  bindings: {
    const SingleActivator(LogicalKeyboardKey.keyS, control: true): _save,
  },
  child: Focus(autofocus: true, child: page),
)
```

- Show what the mouse can do: hover colours, tooltips, a context menu on right-click, visible scrollbars.
- Let people select text, with `SelectionArea` around the page.
- Check that a plugin supports the desktop **before** you build on it. Many are made for phones only.
