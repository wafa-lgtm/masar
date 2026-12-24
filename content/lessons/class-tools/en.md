---
title: Enums, mixins and generics
summary: The class tools that you will meet in every Flutter project.
minutes: 9
---
## enum: a fixed set of choices

```dart
enum Status { waiting, running, done }
```

A `Status` can only be one of these three. Compare that with a text: `'runing'` is a valid text and a bug that nobody notices.

An enum can carry data:

@run enums.dart

When Dart already knows the type, you may leave the name out and start with a dot:

```dart
Status s = .running;                 // Status.running
Column(crossAxisAlignment: .start)   // CrossAxisAlignment.start
```

This is called a **dot shorthand** (since Dart 3.10). New Flutter code uses it a lot.

## Abstract classes: a promise

```dart
abstract interface class NoteStore {
  Future<List<String>> load();
  Future<void> save(List<String> notes);
}

class MemoryStore implements NoteStore {
  List<String> _notes = [];
  @override
  Future<List<String>> load() async => _notes;
  @override
  Future<void> save(List<String> notes) async => _notes = notes;
}
```

`NoteStore` says *what* a store can do. Each class that `implements` it decides *how*. The rest of your app only knows `NoteStore`, so you can use a real database in the app and a `MemoryStore` in tests.

## mixin: add an ability

```dart
mixin Loggable {
  void log(String text) => print('[$runtimeType] $text');
}

class Cart with Loggable {}
```

You will write few mixins, and use one often: `with SingleTickerProviderStateMixin` for animations.

## Generics: a type as a parameter

`List<int>`, `Future<String>` and `State<HomePage>` all have a type in `< >`. You can do the same:

```dart
class Cache<T> {
  T? _value;
  T get(T Function() make) => _value ??= make();
}

final name = Cache<String>();
```

`T` stands for whatever type the user of the class picks. The compiler then checks it everywhere.

## Extensions: new methods on old types

```dart
extension Money on num {
  String get asPrice => '\$${toStringAsFixed(2)}';
}

print(3.5.asPrice); // $3.50
```

@exercise levels
