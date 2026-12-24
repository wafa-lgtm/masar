---
title: Every screen size
summary: One app that fits a small phone, a tablet and a wide window, and speaks Arabic.
minutes: 9
---
The same app may run on a phone 320 wide and in a browser window of 1600. Don’t ask “is this a tablet?”. Ask **“how much room do I have?”**

@run wide.dart

Open this in the [Playground](#/playground) too, where you can change the width of the preview.

## Two ways to ask

```dart
LayoutBuilder(
  builder: (context, constraints) =>
      constraints.maxWidth >= 600 ? const WideView() : const NarrowView(),
)

final width = MediaQuery.sizeOf(context).width;
```

`LayoutBuilder` gives the room this widget has. `MediaQuery` gives the whole window. Prefer the first inside a page, because your widget may have only a part of the window.

Common limits: below 600 one column and a bottom bar, from 600 a `NavigationRail` at the side, from 840 a list and a detail next to each other.

## Small habits that save you

- Use `Expanded`, `Wrap` and `maxWidth` in place of fixed widths.
- Let text grow. Some people set large letters on their phone. Test with 200%.
- Keep things people press at least 48 × 48.
- Put `SafeArea` around the content of full screen pages.
- On desktop and web, people have a mouse and a keyboard: `Tooltip` on icon buttons, and `Tab` must reach everything.

## Arabic and other languages

Flutter turns the whole layout around for right-to-left languages, if you say **start and end** in place of left and right:

```dart
EdgeInsetsDirectional.only(start: 16)
AlignmentDirectional.centerStart
```

To translate your app:

```bash
flutter pub add flutter_localizations --sdk=flutter
```

```bash
flutter pub add intl:any
```

Set `generate: true` under `flutter:` in `pubspec.yaml`, add a file `l10n.yaml`, and write one file per language:

```json
{ "cartItems": "{count, plural, =0{Empty} one{1 item} other{{count} items}}",
  "@cartItems": { "placeholders": { "count": { "type": "int" } } } }
```

Then use `AppLocalizations.of(context)!.cartItems(3)`. Arabic has six plural forms (zero, one, two, few, many, other), so never build such texts with `count == 1 ? … : …`.

@exercise columns
