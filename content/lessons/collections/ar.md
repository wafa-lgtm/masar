---
title: القوائم والمجموعات والخرائط
summary: احفظ قيمًا كثيرة وحوّلها دون كتابة حلقات.
minutes: 11
---
```dart
final cities = ['Oran', 'Tunis', 'Cairo'];      // List: in order, by position
final tags = {'new', 'sale'};                   // Set: no duplicates
final ages = {'Sami': 21, 'Dana': 19};          // Map: value by key
```

- ‏**List** قائمة مرتبة تصل إلى عناصرها بالموضع.
- ‏**Set** مجموعة بلا تكرار.
- ‏**Map** قيم تصل إليها بالمفتاح.

## القائمة List

```dart
cities[0]            // 'Oran', counting starts at 0
cities.length        // 3
cities.last          // 'Cairo'
cities.add('Doha');
cities.remove('Oran');
cities.contains('Tunis')
```

طلب `cities[3]` من قائمة فيها ثلاثة عناصر يرمي `RangeError`، لأن آخر موضع هو `length - 1`. كما أن `first` و`last` مع قائمة فارغة ترميان `Bad state: No element`. استخدم `firstOrNull` إن كان ممكنًا أن تكون القائمة فارغة.

النوع هو `List<String>`. يقول الجزء داخل `< >` ماذا تحتوي القائمة، ولهذا يرفض المترجم `cities.add(5)`.

مع القائمة الفارغة اكتب النوع: `final names = <String>[];`

## الخريطة Map

```dart
ages['Sami']         // 21
ages['Nobody']       // null
ages['Lina'] = 30;   // add or replace
ages.remove('Dana');
for (final MapEntry(:key, :value) in ages.entries) print('$key $value');
```

قراءة مفتاح تعطي قيمة **قابلة للفراغ** لأن المفتاح قد لا يكون موجودًا، ولهذا تكتب `ages['Sami'] ?? 0`.

## حوّل بدل أن تكرر

@run transform.dart

| الدالة | ماذا تعطي |
|---|---|
| `where(test)` | العناصر التي تنجح في الاختبار فقط |
| `map(change)` | كل العناصر بعد تغييرها |
| `fold(start, combine)` | قيمة واحدة من كل العناصر |
| `any(test)` / `every(test)` | ‏`true` أو `false` |
| `sort(compare)` | ترتّب القائمة نفسها |

تعيد `where` و`map` نوعًا كسولًا اسمه `Iterable`. أضف `.toList()` عندما تحتاج إلى قائمة.

## قوائم تبني نفسها

يمكنك وضع `if` و`for` و`...` داخل القائمة، وستفعل ذلك طوال اليوم في Flutter:

```dart
final menu = [
  'Home',
  if (isLoggedIn) 'Profile',
  for (final c in categories) 'Shop: $c',
  ...extraItems, // all items of another list
];
```

:::warn اسمان لقائمة واحدة
السطر `final b = a;` لا ينسخ القائمة، فالاسمان يشيران إلى القائمة نفسها وأي تغيير عبر `b` يظهر في `a`. للنسخ اكتب `final b = [...a];`. ستظهر أهمية ذلك عندما تصل إلى إدارة الحالة.
:::

@exercise cart
