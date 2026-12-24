---
title: Lists and grids
summary: Show ten items or ten thousand, and keep each row’s state in the right place.
minutes: 9
---
For a list whose length you don’t know, use `ListView.builder`. It builds only the rows on the screen, so ten thousand items cost no more than ten.

@run contacts.dart

- `itemCount` says how many there are. Forget it and the list never ends, until you hit a `RangeError`.
- `itemBuilder` gets the position and returns that row.
- `ListView.separated` also has a builder for the line in between.
- `ListView(children: […])` is fine for a short, fixed list such as a settings page.

A grid works the same way. Here every tile is at most 180 wide, so the number of columns follows the screen:

```dart
GridView.builder(
  gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
    maxCrossAxisExtent: 180,
    crossAxisSpacing: 12,
    mainAxisSpacing: 12,
  ),
  itemCount: photos.length,
  itemBuilder: (context, i) => PhotoTile(photos[i]),
)
```

## Don’t forget the empty list

```dart
body: items.isEmpty
    ? const Center(child: Text('No notes yet. Press + to write one.'))
    : ListView.builder(…)
```

A blank screen looks broken. Say what is missing and what to do.

## Swipe to delete, pull to refresh

```dart
Dismissible(
  key: ValueKey(note.id),
  onDismissed: (_) => setState(() => notes.remove(note)),
  child: ListTile(title: Text(note.text)),
)

RefreshIndicator(onRefresh: _load, child: ListView.builder(…))
```

## Keys

When a list changes order, Flutter matches old rows to new ones **by position**. If the rows hold state, such as a ticked box or typed text, that state can end up on the wrong row. A key says who is who:

```dart
TaskRow(key: ValueKey(task.id), task: task)
```

Use something that belongs to the item, like its id. The position in the list, or a random number, does not help.

@exercise tasks
