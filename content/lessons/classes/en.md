---
title: Classes and objects
summary: Group data with the code that works on it.
minutes: 11
---
A class describes a kind of thing. An object is one such thing.

@run account.dart

- `owner` and `_balance` are **fields**, the data of each object.
- `Account(this.owner)` is the **constructor**. `this.owner` stores the argument in the field.
- `deposit` is a **method**.
- `get isEmpty` is a **getter**: it looks like a field but is calculated.
- A name that starts with `_` is **private to its file**. Others cannot set `_balance` to a nonsense value.

## Constructors

Classes in Flutter code nearly always take named parameters:

```dart
class Product {
  final String name;
  final double price;
  final bool onSale;

  const Product({required this.name, required this.price, this.onSale = false});

  // A named constructor: a second way to make one.
  const Product.free(this.name) : price = 0, onSale = false;
}

final p = Product(name: 'Pen', price: 1.5);
```

There is no `new`. If all fields are `final`, the constructor can be `const`.

Since Dart 3.13 you can write the fields and the constructor in one line. This is called a **primary constructor**, and it means the same thing:

```dart
class Product({
  required final String name,
  required final double price,
  final bool onSale = false,
});
```

You will see both. Most tutorials and packages still use the longer form, and so does this course where you need to read other people’s code.

## Inheritance

```dart
class Animal {
  String sound() => '…';
}

class Cat extends Animal {
  @override
  String sound() => 'Meow';
}
```

`Cat` gets everything that `Animal` has, and `@override` replaces a part of it. You will use this in every Flutter file: `class HomePage extends StatelessWidget` and `@override Widget build(…)`.

:::tip Prefer objects inside objects
Apart from extending Flutter’s own classes, you rarely need `extends`. A `Car` that *has* an `Engine` is easier to change than a `Car` that *is* an `Engine`.
:::

## When are two objects equal?

```dart
Product(name: 'Pen', price: 1) == Product(name: 'Pen', price: 1) // false!
```

By default `==` asks “is it the same object?”, not “is the content the same?”. The next lessons show records, which compare by content.

@exercise timer
