---
title: Moving between screens
summary: Push, pop, bring back an answer, and use real addresses.
minutes: 10
---
Screens lie on top of each other like cards. **Push** puts a new one on top, **pop** takes it away.

```dart
Navigator.push(
  context,
  MaterialPageRoute(builder: (context) => DetailPage(book: book)),
);

Navigator.pop(context);
```

You pass data in through the constructor, as with any widget. The back button in the app bar appears by itself.

@run push.dart

## Bring back an answer

`push` gives a `Future` that completes when the screen closes. `pop` may carry a value:

```dart
final color = await Navigator.push<Color>(context, …);
if (color != null) setState(() => _color = color);

// in the other screen
Navigator.pop(context, Colors.red);
```

The answer is `null` when the user simply went back.

## Addresses, with go_router

On the web, people expect `/books/42` in the address bar, and links that open the right screen. On phones, notifications and shared links need the same. The package `go_router`, made by the Flutter team, does this:

```dart
final router = GoRouter(routes: [
  GoRoute(
    path: '/',
    builder: (context, state) => const HomePage(),
    routes: [
      GoRoute(
        path: 'books/:id',
        builder: (context, state) => BookPage(id: state.pathParameters['id']!),
      ),
    ],
  ),
]);

MaterialApp.router(routerConfig: router)

context.go('/books/42');    // go there, replacing the stack
context.push('/books/42');  // put it on top
```

Start with plain `Navigator` while you learn. Take `go_router` when the app will run on the web, needs links, or has more than a handful of screens. This page has no packages installed, so try `go_router` on your computer.

## Tabs are not navigation

A `NavigationBar` switches between equal places. It does not push anything. Keep an `index`, and show the matching page with `IndexedStack`, which also keeps the scroll position of each tab:

```dart
body: IndexedStack(index: _tab, children: const [HomePage(), SearchPage(), MePage()]),
```

:::warn “Navigator operation requested with a context that does not include a Navigator”
The `context` you used is above the `MaterialApp`. Move the button into a widget of its own below it.
:::

@exercise pick
