---
title: Null safety
summary: How Dart stops the most common crash before the program even runs.
minutes: 9
---
`null` means “no value”. In many languages any variable may be null, and using it crashes the program. Dart makes you say which ones may be empty:

```dart
String name = 'Huda';  // always a text
String? nickname;      // a text, or null
```

The `?` is part of the type. `String?` and `String` are different types, and the compiler won’t let you mix them up:

```dart
print(name.length);      // fine
print(nickname.length);  // Error: nickname can be null
```

That error is a gift. It is a crash that never reached your users.

## Four ways to deal with it

@run ways.dart

| You write | It means |
|---|---|
| `x ?? 'none'` | `x`, or `'none'` when `x` is null |
| `x?.length` | the length, or null when `x` is null |
| `x ??= 5` | set `x` to 5 only when it is null |
| `if (x != null) { … }` | inside, Dart knows that `x` has a value |

The last one is called **promotion**: after the check, `String?` turns into `String` for that block. It works for local variables. For a field of a class, copy it first, or use the short form:

```dart
if (user.email case final email?) {
  send(email); // email is a String here
}
```

## The dangerous one: `!`

```dart
print(nickname!.length);
```

`!` says “trust me, this is not null”. If you are wrong, the program throws `Null check operator used on a null value`. That is one of the most common Flutter crashes.

:::tip Before you type `!`
Ask: what should the user see when it *is* null? The answer is nearly always a `??` or an `if`.
:::

## late

Sometimes a value arrives a little after the object is made. `late` promises that you will set it before anyone reads it:

```dart
late final String token;

void start() {
  token = 'abc123';
}
```

Read it too early and you get a `LateInitializationError`. Use `late` for things you create in `initState` later in this course, and not as a way to silence the compiler.

@exercise display-name
