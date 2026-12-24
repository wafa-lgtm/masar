---
title: Waiting without freezing
summary: Futures, async and await, and streams.
minutes: 11
---
Reading a file or asking a server takes time. If the program stood still while waiting, the screen would freeze. Dart starts the work, **goes on with other things**, and comes back when the answer arrives.

A value that will arrive later is a `Future`.

@run order.dart

Read the output with care. `ask` stops at `await`, but `main` goes on. That is why “Meanwhile” is printed before “Got”.

## async and await

```dart
Future<String> loadName() async {
  final response = await fetch('/me');
  return response.name;
}
```

- `async` lets a function use `await`, and makes it return a `Future`.
- `await` means “continue here when it is ready”. Only this function pauses, not the app.
- Without `await` you hold the *promise*, not the value. If you see `Instance of 'Future<String>'` on the screen, an `await` is missing.

## Do several things at once

```dart
// One after the other: 2 + 2 = 4 seconds
final user = await loadUser();
final news = await loadNews();

// Together: 2 seconds
final (user, news) = await (loadUser(), loadNews()).wait;
```

Use the second form when the calls don’t need each other.

## Streams: many values over time

A `Future` gives one value. A `Stream` gives many: a clock, a location, chat messages.

```dart
Stream<int> countdown(int from) async* {
  for (var i = from; i > 0; i--) {
    yield i;
    await Future.delayed(const Duration(seconds: 1));
  }
}

await for (final n in countdown(3)) print(n);
```

If you subscribe with `.listen(…)`, keep the subscription and `cancel()` it when the screen closes. Otherwise it goes on in the background.

:::deep Is this a second thread?
No. Dart runs your code on one thread with a queue of events. `await` puts the rest of the function into that queue. This works because waiting for a network costs no computing. A **heavy calculation** does block the screen, though. Move that to another isolate with `Isolate.run(() => work())`, which the performance lesson covers.
:::

## The Flutter trap

After an `await`, the user may have left the screen. Check before you touch it:

```dart
final data = await load();
if (!mounted) return;
setState(() => _data = data);
```

@exercise together
