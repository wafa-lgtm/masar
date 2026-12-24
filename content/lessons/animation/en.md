---
title: Movement
summary: Let changes glide instead of jump, mostly with one word changed.
minutes: 8
---
Movement shows people what changed and where it went. Flutter gives you most of it for almost no work.

## Implicit: change a value, Flutter fills in the way

Put `Animated` in front of a widget’s name, and add a `duration`:

@run box.dart

Each time a value changes, the widget glides to the new one. There are many: `AnimatedContainer`, `AnimatedOpacity`, `AnimatedAlign`, `AnimatedPadding`, `AnimatedDefaultTextStyle`. To change one widget into another, use `AnimatedSwitcher`; give the child a `key` so that Flutter sees a new one.

`curve` sets the character. `Curves.easeOut` starts fast and lands softly, which suits things that enter the screen.

## Hero: fly to the next screen

Wrap the same picture on both screens, with the same `tag`:

```dart
Hero(tag: book.id, child: Image.asset(book.cover))
```

When you push the second screen, the picture flies to its new place.

## Explicit: when you need control

For movement that repeats, or that you start and stop yourself, use an `AnimationController`:

```dart
class _SpinnerState extends State<Spinner> with SingleTickerProviderStateMixin {
  late final _turn = AnimationController(vsync: this, duration: const Duration(seconds: 2))..repeat();

  @override
  void dispose() {
    _turn.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) =>
      RotationTransition(turns: _turn, child: const Icon(Icons.refresh, size: 64));
}
```

The controller counts from 0 to 1. `vsync` ties it to the screen’s refresh, and stops it while the screen is hidden. **Always dispose it.**

## Good taste

- 150 to 300 milliseconds for most things. Longer feels slow the tenth time.
- Move only what the user should look at.
- Some people get dizzy. Respect their setting:

```dart
final still = MediaQuery.disableAnimationsOf(context);
AnimatedContainer(duration: still ? Duration.zero : const Duration(milliseconds: 250), …)
```

@exercise expand
