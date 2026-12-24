---
title: Finish and release
summary: The last ten percent, the whole app, and the way to other people’s phones.
minutes: 14
---
The app works. What makes it feel finished is small, and there is a lot of it:

- **An empty screen** that says what to do.
- **Undo** in place of “Are you sure?”. People press yes without reading. Undo really helps.
- **Dark mode**, which `ColorScheme.fromSeed` gives you for free.
- **Movement** where something changes.
- **Large text, a narrow phone, a wide window.** Try all three.

## Your last exercise

@exercise undo

## The whole app

This is Habits, complete, in about 340 lines. You know every one of them.

@run app.dart

## Bring it to your phone

1. Put the classes into their files, as in the last lessons.
2. Use `PreferencesStore` in place of `MemoryStore`.
3. Check it:

```bash
flutter analyze && flutter test
```

4. Give it an icon, a name and an application ID ([Publish for Android](#/learn/android-release)).
5. Put it on your phone:

```bash
flutter run --release
```

6. Or on the web, for anyone to try ([Publish on the web](#/learn/web-release)):

```bash
flutter build web --base-href /habits/
```

## Before others get it

- [ ] Works after closing and opening again
- [ ] Works without a network
- [ ] No overflow with text at 200%
- [ ] Every icon button has a tooltip
- [ ] Looks right in light and in dark
- [ ] Tried in release mode, on a real device
- [ ] A friend used it **without your help**, and you only watched

The last point will teach you more than any lesson.

## Where to go from here

| Build this next | You learn |
|---|---|
| A page with the last 12 weeks for each habit | `GridView`, `CustomPainter` |
| A reminder in the evening | `flutter_local_notifications`, permissions |
| Arabic and English | `intl`, plural forms, right-to-left |
| The same habits on two devices | Login, Firestore or Supabase |
| A chart of the week | `fl_chart` |

Then build something **you** need yourself. An app that you use every day is the best teacher there is. You will find courses, communities and free certificates under [Resources](#/resources).

:::tip You are a Flutter developer now
Not because you know everything. Nobody does. But you can read an error, find its cause, look things up and finish an app. That is the job.
:::
