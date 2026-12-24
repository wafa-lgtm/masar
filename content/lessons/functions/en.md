---
title: Functions
summary: Named parameters, short functions, and passing functions around.
minutes: 9
---
```dart
int add(int a, int b) {
  return a + b;
}
```

The return type comes first. `void` means that nothing comes back. When the body is one expression, use the arrow:

```dart
int add(int a, int b) => a + b;
```

`=> x` is short for `{ return x; }`. It takes one expression only, no `if` blocks and no semicolons inside.

## Named parameters

Look at this Flutter line:

```dart
Text('Hello', maxLines: 1, textAlign: TextAlign.center)
```

`'Hello'` is positional. `maxLines` and `textAlign` are **named**: they go in any order, and most are optional. You make them with braces:

```dart
void greet(String name, {String greeting = 'Hello', required int age}) {
  print('$greeting $name, $age');
}

greet('Rana', age: 20);
greet('Rana', age: 20, greeting: 'Hi');
```

- With a default value, you may leave it out.
- `required` means that the caller must give it.
- With neither, the type must allow null: `{String? title}`.

Almost every widget is built with named parameters, so this is the syntax to know well.

## Functions are values

You can store a function, or give it to another function:

@run callback.dart

A function without a name, such as `(name) => 'Hi $name'`, is an **anonymous function**. When you pass one so that somebody else can call it later, it is a **callback**. That is how buttons work:

```dart
FilledButton(onPressed: save, child: Text('Save'))
FilledButton(onPressed: () => save(), child: Text('Save'))
FilledButton(onPressed: save(), child: Text('Save')) // wrong
```

The third line calls `save` immediately, while the screen is being built, and hands over its result. **No parentheses means “here is the function”. Parentheses mean “run it now”.**

## Scope and closures

A variable lives inside the braces where it was made. A function made inside can still use it later:

```dart
Function counter() {
  var count = 0;
  return () => ++count;
}
```

Each call of `counter()` makes a new `count`, and the returned function remembers its own. This is a *closure*. You use closures each time a button changes a variable around it.

@exercise repeat
