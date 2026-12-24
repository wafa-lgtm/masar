---
title: Layout
summary: One rule explains rows, columns, and nearly every layout error.
minutes: 13
---
Learn this sentence by heart. It is the official rule of Flutter layout:

> **Constraints go down. Sizes go up. The parent sets the position.**

1. A parent tells its child: “you may be between this and that wide, and between this and that high”.
2. The child picks a size inside those limits and reports it.
3. The parent decides where to put the child.

So a widget **cannot have any size it wants**, and it does not know its own position. `SizedBox(width: 100)` directly in the body of a full screen parent may be forced to another width. Wrapped in a `Center`, it gets its 100, because `Center` says “be as small as you like”.

## Row and Column

A `Row` goes along the width. Its **main axis** is horizontal and its **cross axis** is vertical. For a `Column` it is the other way round.

@run axis.dart

Change `mainAxisAlignment` to `.start`, `.center`, `.spaceBetween`, and `.spaceEvenly`, and reload each time. Then change `crossAxisAlignment` to `.stretch`. Also try the `spacing:` parameter: it puts equal gaps between children.

## Sharing the space

`Expanded` takes all the space that is left:

```dart
Row(children: [
  Icon(Icons.search),
  Expanded(child: TextField()),   // the rest of the row
  IconButton(…),
])
```

With two `Expanded`, `flex: 2` and `flex: 1` share the space two to one. `Flexible` is similar, but lets the child be smaller.

`Expanded` only works **directly** inside a `Row`, `Column` or `Flex`. Anywhere else you get `Incorrect use of ParentDataWidget`.

## The two errors everybody meets

**Yellow and black stripes: `A RenderFlex overflowed by 42 pixels`.** The children need more room than there is. Wrap the long one in `Expanded`, or let the page scroll with `SingleChildScrollView`.

**`Vertical viewport was given unbounded height`.** A `ListView` wants to be as high as possible, and a `Column` says “as high as you like”. Nobody gives a number. Wrap the list in `Expanded`.

## The other tools

| Widget | Does |
|---|---|
| `Stack` + `Positioned` | Puts things on top of each other |
| `Wrap` | A row that continues on the next line. Good for tags |
| `ConstrainedBox(maxWidth: 600)` | Keeps text readable on wide screens |
| `AspectRatio` | Fixed shape, such as 16:9 |
| `SafeArea` | Stays clear of the notch and the home bar |

:::tip Draw it first
Take a screenshot of any app and draw boxes: is this a row or a column? What is inside? Go from the outside in. After five screens you will do it in your head.
:::

@exercise profile
