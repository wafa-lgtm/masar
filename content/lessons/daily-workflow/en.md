---
title: The daily workflow
summary: Hot reload, the commands you use every day, and how to get unstuck.
minutes: 9
---
## Reload or restart?

While `flutter run` is active, its terminal listens to single keys:

| Key | Name | Takes | Keeps your place in the app? |
|---|---|---|---|
| `r` | Hot reload | under a second | Yes |
| `R` | Hot restart | a few seconds | No, state starts over |
| `q` | Quit | | |

In VS Code, saving a file does a hot reload.

Hot reload sends the changed code to the running app and calls `build` again. It does **not** run old code twice, so some changes need a restart:

- code in `main()` or `initState()`
- the starting value of a variable that already exists
- global and `static` variables

And some need a full stop and `flutter run`: a new package with native code, a new icon, or a changed file under `android/` or `ios/`.

:::tip The rule
The screen does not show your change? Press `R`. Still not? Stop and run again.
:::

Try it here. Run, press the button a few times, then change the colour and reload: the number stays. Now change `int count = 0` to `int count = 100` and reload: nothing happens until you press **Restart**.

@run reload.dart

## Commands to know by heart

| Command | When |
|---|---|
| `flutter run` | Start the app |
| `flutter analyze` | Find mistakes without running |
| `dart format .` | Make the layout of the code uniform |
| `dart fix --apply` | Let the tool apply its own suggestions |
| `flutter test` | Run the tests |
| `flutter pub add http` | Add a package |
| `flutter pub outdated` | See which packages have updates |
| `flutter clean` | Delete generated files when a build acts strangely |
| `flutter upgrade` | Get the newest stable Flutter |

`flutter help` lists them all, and `flutter help run` explains one.

## Use Git from the first day

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "Start"
```

Commit each time something works. Then breaking things costs nothing: `git diff` shows what you changed, and `git restore .` brings back the last working version. (`git restore .` throws away your uncommitted edits, so look at the diff first.) The project already has a `.gitignore` that leaves out generated files.

## When you are stuck

1. **Read the message.** The first line says what, and the first line with one of your own files says where.
2. **Make it smaller.** Remove code until the error goes away. The last thing you removed is involved.
3. **Search the exact text** of the message, without your own names in it. Look at the date of the answer: Flutter advice from before 2023 is often out of date.
4. **Ask with a small example** that others can run. The [Playground](#/playground) can make you a link.

An AI assistant can explain code well, but it often answers with old Flutter. Check its imports and run what it gives you before you trust it.
