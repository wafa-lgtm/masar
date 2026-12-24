---
title: Making it fast
summary: Measure first, then repair the few things that really slow an app down.
minutes: 9
---
A screen with 60 Hz draws a new picture every **16 milliseconds**. At 120 Hz it is 8. If your code takes longer, a picture is skipped, and people see a stutter. This is called **jank**.

## Measure, in the right mode

```bash
flutter run --profile
```

Debug mode is slow by nature and says nothing about speed. **Profile mode** compiles as for release, but keeps the measuring tools. Use a real phone, best a cheap one, since profile mode does not run on simulators and emulators.

Open the **Performance** view in DevTools. Each frame has two bars:

- **UI**: your Dart code, such as `build` and layout. Too long? Too much work, or too many rebuilds.
- **Raster**: drawing. Too long? Expensive effects, such as large blurs and transparency over big areas.

## The usual suspects

| Problem | Cure |
|---|---|
| A long list in a `Column` | `ListView.builder` |
| Sorting or parsing in `build` | Do it once, when the data changes |
| `setState` high up rebuilds the whole screen | Move the state down, into a small widget |
| Many widgets that never change | `const` |
| Huge photos in tiny boxes | `Image.asset(…, cacheWidth: 200)` |
| `Opacity` in animations | `AnimatedOpacity` or `FadeTransition` |
| 100 MB of JSON | `await compute(parse, text)` |

The last one starts an **isolate**, a second worker with its own memory. Dart code normally runs on one thread, so a long calculation freezes the screen. `await` does not help there: it is good at waiting, not at calculating. On the web, `compute` runs on the same thread, so there the screen does wait.

@run rebuild.dart

Press the button and read the console. The whole page is rebuilt for one number. Now move the counter into its own widget, and see how `Page` stays quiet.

## Memory leaks

Memory that only grows usually has one cause: something was opened and never closed. Go through your `State` classes. Every controller, subscription and timer needs its line in `dispose`.

## The size of the app

```bash
flutter build apk --analyze-size --target-platform android-arm64
```

This shows what takes the space. It is nearly always pictures and fonts.

:::tip Don’t repair what isn’t broken
Flutter is fast. Write clear code, use builders for lists and `const` where the analyzer suggests it. Then measure, and change only what the numbers show.
:::

@exercise lazy
