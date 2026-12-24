---
title: Debugger and DevTools
summary: Stop the program, look inside, and walk through it line by line.
minutes: 12
---
`print` answers one question. A **debugger** lets you ask as many as you like, while the program stands still.

## Try it here

Press **Step through** and move with the arrow buttons. Watch the variables and the call stack:

@run steps.dart

The program should say 90, but says 87. Step until `total` gets a value that you did not expect. That step is the bug.

## In your editor

1. Click left of a line number. A red dot appears: a **breakpoint**.
2. Start with <kbd>F5</kbd> (VS Code) or the bug icon (Android Studio).
3. Use the app. It stops when it reaches the line.

| Button | VS Code | Does |
|---|---|---|
| Continue | <kbd>F5</kbd> | Runs to the next breakpoint |
| Step over | <kbd>F10</kbd> | One line. Calls run through |
| Step into | <kbd>F11</kbd> | Goes into the function that is called |
| Step out | <kbd>Shift</kbd> <kbd>F11</kbd> | Runs to the end of this function |

While it stands still, you can hover over any variable, or type an expression into the debug console, such as `items.where((i) => i.price < 0)`.

**Conditional breakpoints** save much clicking. Right-click the red dot and enter `item.price < 0`. It stops only then. A **logpoint** prints a message without stopping, and without changing your code.

## Printing well

```dart
debugPrint('cart: ${cart.length} items');   // long output is not cut off
debugPrintStack(label: 'who calls me?');     // prints the call stack
debugDumpApp();                              // the whole widget tree
assert(price >= 0, 'price was $price');      // checked in debug mode only
```

## Flutter DevTools

DevTools is a set of views that connect to your running app. In VS Code, run the command **Dart: Open DevTools**. On this site, press **DevTools** in the [Playground](#/playground) while a Flutter program runs.

| View | Answers |
|---|---|
| **Inspector** | Which widget is this? Why is it so wide? Click it on the screen, and jump to its code |
| **Performance** | Which frames were slow, and why? |
| **CPU profiler** | Which function takes the time? |
| **Memory** | What is growing, and who holds on to it? |
| **Network** | Which requests went out, and what came back? |
| **Logging** | All messages in one place |

The Inspector’s **Flex explorer** shows rows and columns as a drawing, and lets you try alignments on the running app.

:::tip Which tool when?
Wrong value: the debugger. Wrong place on the screen: the Inspector. Slow: Performance, in profile mode. Happens only sometimes: a logpoint.
:::

@exercise wrong
