---
title: Lists, sets and maps
summary: Hold many values, and transform them without writing loops.
minutes: 11
---
```dart
final cities = ['Oran', 'Tunis', 'Cairo'];      // List: in order, by position
final tags = {'new', 'sale'};                   // Set: no duplicates
final ages = {'Sami': 21, 'Dana': 19};          // Map: value by key
```

## List

```dart
cities[0]            // 'Oran', counting starts at 0
cities.length        // 3
cities.last          // 'Cairo'
cities.add('Doha');
cities.remove('Oran');
cities.contains('Tunis')
```

`cities[3]` in a list of three items throws a `RangeError`, because the last position is `length - 1`. Also, `first` and `last` on an empty list throw `Bad state: No element`. Use `firstOrNull` when the list may be empty.

The type is `List<String>`. The part in `< >` says what is inside, so the compiler refuses `cities.add(5)`.

For an empty list, say the type: `final names = <String>[];`

## Map

```dart
ages['Sami']         // 21
ages['Nobody']       // null
ages['Lina'] = 30;   // add or replace
ages.remove('Dana');
for (final MapEntry(:key, :value) in ages.entries) print('$key $value');
```

Reading a key gives a **nullable** value, because the key may be missing. That is why you write `ages['Sami'] ?? 0`.

## Transform instead of looping

@run transform.dart

| Method | Gives |
|---|---|
| `where(test)` | only the items that pass |
| `map(change)` | every item, changed |
| `fold(start, combine)` | one value from all items |
| `any(test)` / `every(test)` | `true` or `false` |
| `sort(compare)` | sorts the list itself |

`where` and `map` return a lazy `Iterable`. Add `.toList()` when you need a list.

## Lists that build themselves

You can put `if`, `for` and `...` inside a list. In Flutter you will do this all day:

```dart
final menu = [
  'Home',
  if (isLoggedIn) 'Profile',
  for (final c in categories) 'Shop: $c',
  ...extraItems, // all items of another list
];
```

:::warn Two names, one list
`final b = a;` does not copy a list. Both names point to the same one, so a change through `b` is visible in `a`. Copy with `final b = [...a];`. This matters a lot when you reach state management.
:::

@exercise cart
