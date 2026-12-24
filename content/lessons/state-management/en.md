---
title: Sharing state
summary: When setState is not enough, and how the popular packages compare.
minutes: 12
---
`setState` is right for things that concern one widget: an open panel, the text being typed. Some data concerns many screens: who is signed in, what is in the cart. Handing it down through ten constructors gets tiresome.

So take the data **out of the widgets**, into a class of its own. The widgets listen to it.

## The tools that come with Flutter

@run cart.dart

- `ChangeNotifier` gives a class the method `notifyListeners()`. Call it after every change.
- `ListenableBuilder` builds its part again whenever that happens, and nothing else.
- `Cart` knows nothing about widgets, so you can test it without a screen.

For a single value there is `ValueNotifier<int>(0)`: set `.value`, and its listeners are told.

## Reaching it from anywhere

How does a screen deep in the tree find the cart? The package `provider` puts it into the tree, and `context` finds it:

```dart
runApp(
  ChangeNotifierProvider(create: (_) => Cart(), child: const MyApp()),
);

final count = context.watch<Cart>().count;        // rebuild on change
onPressed: () => context.read<Cart>().add(item);  // only call something
```

`watch` in `build`, `read` in button handlers. `ProviderNotFoundException` means that the provider is not above the widget that asks.

## The popular choices

| | Idea | Good for |
|---|---|---|
| `setState` | State inside one widget | One widget |
| `ChangeNotifier` + `provider` | A class that tells listeners | Learning, small and medium apps. Used in Flutter’s own architecture guide |
| `flutter_riverpod` | Providers outside the tree, checked by the compiler. Loading and errors built in | Apps with much data from the network |
| `flutter_bloc` | Events go in, states come out. Strict and easy to follow | Big teams |
| `signals` | Values that know who reads them | Little code |

The same counter with Riverpod:

```dart
class Counter extends Notifier<int> {
  @override
  int build() => 0;
  void add() => state++;
}
final counterProvider = NotifierProvider<Counter, int>(Counter.new);

// in a ConsumerWidget
Text('${ref.watch(counterProvider)}')
```

And with Bloc’s small form, a Cubit:

```dart
class CounterCubit extends Cubit<int> {
  CounterCubit() : super(0);
  void add() => emit(state + 1);
}

BlocBuilder<CounterCubit, int>(builder: (context, count) => Text('$count'))
```

:::tip Which one?
Learn `ChangeNotifier` first: the others are built around the same idea. Then pick **one** for your app and stay with it. The choice matters far less than keeping data out of your widgets.
:::

@exercise cart
