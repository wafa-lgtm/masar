---
title: Install Flutter
summary: Set up your own computer, one check at a time.
minutes: 15
---
You can take most of this course in the page. Install Flutter when you want your apps on a real phone or your own disk. Plan about an hour, most of it downloads.

## 1. Prepare the computer

:::os windows
You need Windows 10 or 11 and about 10 GB of free space.

1. Install [Git for Windows](https://gitforwindows.org).
2. Install [Visual Studio Code](https://code.visualstudio.com).

Choose a folder for Flutter with no spaces and no special characters in its path, and not under `C:\Program Files`. `C:\Users\you\develop` is a good place.
:::
:::os macos
You need a recent macOS. Open **Terminal** and install Apple’s command line tools, which include Git:

```bash
xcode-select --install
```

Then install [Visual Studio Code](https://code.visualstudio.com).
:::
:::os linux
On Debian or Ubuntu, install the tools Flutter calls:

```bash
sudo apt-get update && sudo apt-get install -y curl git unzip xz-utils zip libglu1-mesa
```

Then install [Visual Studio Code](https://code.visualstudio.com).
:::
:::os chromeos
Turn on **Linux development environment** in the ChromeOS settings, open its terminal, and run:

```bash
sudo apt-get update && sudo apt-get install -y curl git unzip xz-utils zip libglu1-mesa
```

Then install the Linux version of [Visual Studio Code](https://code.visualstudio.com).
:::

## 2. Install the Flutter SDK

The simplest way is to let VS Code do it.

1. In VS Code, open **Extensions**, search for **Flutter**, and install it. It brings the Dart extension with it.
2. Open the command palette with Ctrl+Shift+P (⌘⇧P on a Mac) and choose **Flutter: New Project**.
3. When it says that it cannot find the SDK, choose **Download SDK**, pick your folder, and wait.
4. Choose **Add SDK to PATH**.
5. Close every terminal window and open a new one. Old windows don’t know the new path.

:::deep Without VS Code
Download the archive for your system from [the manual install page](https://docs.flutter.dev/install/manual), extract it into your folder, and add its `bin` folder to `PATH` yourself. On macOS and Linux that is one line at the end of `~/.zshrc` or `~/.bashrc`:

```bash
export PATH="$HOME/develop/flutter/bin:$PATH"
```
:::

## 3. Ask the doctor

```bash
flutter doctor
```

`flutter doctor` lists what works and what is missing.

```text
[✓] Flutter (Channel stable, 3.50.4, …)
[✗] Android toolchain - develop for Android devices
    ✗ Unable to locate Android SDK.
[✓] Chrome - develop for the web
[✓] Connected device (1 available)
```

**You don’t need every line green.** You need the ones for the systems you build for. With only Flutter and Chrome, you can already make web apps. `flutter doctor -v` gives the full details.

## 4. Add a target

:::os android
Works on Windows, macOS, Linux and ChromeOS.

1. Install [Android Studio](https://developer.android.com/studio) and open it once. Its first-run assistant downloads the Android SDK.
2. In **SDK Manager → SDK Tools**, tick **Android SDK Command-line Tools**.
3. Accept the licences:

```bash
flutter doctor --android-licenses
```

**On a real phone:** open Settings → About phone, tap **Build number** seven times, then turn on **USB debugging** in Developer options. Plug the phone in and accept the question on its screen.

**On an emulator:** in Android Studio open **Device Manager**, create a phone, and start it.
:::
:::os ios
Needs a Mac.

1. Install **Xcode** from the App Store. It is a large download.
2. Point the tools at it and accept the licence:

```bash
sudo sh -c 'xcode-select -s /Applications/Xcode.app/Contents/Developer && xcodebuild -runFirstLaunch'
```

```bash
sudo xcodebuild -license
```

```bash
xcodebuild -downloadPlatform iOS
```

3. Open the Simulator, or plug in an iPhone and turn on **Developer Mode** under Settings → Privacy & Security.

No Mac? You can still build everything here for Android and the web, and let a cloud build service make the iPhone version later.
:::
:::os windows
For Windows desktop apps, install [Visual Studio](https://visualstudio.microsoft.com) (not VS Code) with the workload **Desktop development with C++**.
:::
:::os linux
For Linux desktop apps:

```bash
sudo apt-get install -y clang cmake ninja-build pkg-config libgtk-3-dev libstdc++-12-dev
```
:::
:::os web
Install Google Chrome. That is all.
:::

Run `flutter doctor` again, then see what you can launch on:

```bash
flutter devices
```

## When something fails

| You see | Cause | Do this |
|---|---|---|
| `flutter: command not found` or `not recognized` | The terminal does not know the folder | Open a new terminal. If it stays, add `bin` to `PATH` |
| `cmdline-tools component is missing` | One Android tool is not ticked | SDK Manager → SDK Tools → Command-line Tools |
| `Android license status unknown` | Licences not accepted | `flutter doctor --android-licenses` |
| Phone missing from `flutter devices` | Cable, or USB debugging off | Try another cable, then accept the prompt on the phone |

:::warn Don’t run Flutter with sudo or as administrator
It creates files that you cannot change later as yourself, and strange errors follow.
:::
