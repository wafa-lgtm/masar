---
title: Testing
summary: Let the computer check your app after every change.
minutes: 12
---
A test is a small program that uses your code and complains when the result is wrong. Its real gift: you can change old code without fear.

| Kind | Checks | Speed | How many |
|---|---|---|---|
| **Unit** | One function or class | Milliseconds | Many |
| **Widget** | One screen, without a device | Fast | Some |
| **Integration** | The whole app on a real device | Slow | A few |

## Unit test

Files lie in `test/` and end in `_test.dart`:

```dart
import 'package:flutter_test/flutter_test.dart';
import 'package:shop/cart.dart';

void main() {
  group('Cart', () {
    late Cart cart;
    setUp(() => cart = Cart());

    test('starts empty', () {
      expect(cart.total, 0);
    });

    test('adds up prices', () {
      cart..add(2.5)..add(4);
      expect(cart.total, 6.5);
    });

    test('refuses negative prices', () {
      expect(() => cart.add(-1), throwsArgumentError);
    });
  });
}
```

```bash
flutter test
```

## Widget test

```dart
testWidgets('plus button counts up', (tester) async {
  await tester.pumpWidget(const MyApp());
  expect(find.text('0'), findsOneWidget);

  await tester.tap(find.byIcon(Icons.add));
  await tester.pump();                       // draw the next frame

  expect(find.text('1'), findsOneWidget);
});
```

**Find, act, pump, expect.** Forgetting `pump` is the usual mistake: without it, the screen is still the old one. `pumpAndSettle` waits until all animations are over, but it never returns while a `CircularProgressIndicator` is spinning.

## Integration test

It has the same look, but lives in `integration_test/`, starts the real app and runs on a device:

```bash
flutter test integration_test
```

## Fakes

Tests must not depend on the network. Hand in a stand-in:

```dart
class FakeRepository implements TaskRepository {
  @override
  Future<List<Task>> tasks() async => [Task('Buy bread')];
}
```

The package `mocktail` makes such stand-ins for you, and can check which calls were made.

## What is worth testing?

Rules that involve money, dates or decisions. Edges: empty, one, very many, negative, `null`. And **every bug you repair**: first write a test that shows it, then fix it. It will never come back unseen.

@run mini.dart

This tiny test runner shows that there is no magic in it. `flutter test` does the same, with more comfort.

@exercise hunter
