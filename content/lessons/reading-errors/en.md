---
title: Reading error messages
summary: Three kinds of errors, and how to find the one line that matters.
minutes: 10
---
An error message is the best help you can get: it names the problem and the place. The trick is to know which line to read.

## Three moments when things go wrong

| Moment | You see | Example |
|---|---|---|
| **Before running** | A red line in the editor, `dart analyze`, or a failed build | `The getter 'lenght' isn't defined` |
| **While running** | An exception with a stack trace, a red screen | `Null check operator used on a null value` |
| **Never** | Nothing. The result is simply wrong | The total is one dollar too low |

The first kind is the cheapest: let the compiler find as much as it can. That is why types and null safety exist. The third kind is the hardest. The next lesson and tests help with that.

## Reading a stack trace

Run this. It crashes on purpose:

@run crash.dart

```text
Bad state: No element
#0      List.first          (dart:core-patch/growable_array.dart:352:5)
#1      cheapest            (package:shop/main.dart:4:58)
#2      report              (package:shop/main.dart:7:24)
#3      main                (package:shop/main.dart:12:9)
```

1. **First line: what happened.** `No element`: somebody asked for the first item of an empty list.
2. **Go down to the first line with your own file.** Here `main.dart:4:58`, line 4, column 58. Everything above is Dart’s own code, and Dart is not broken.
3. **Go on down to find the cause.** Line 4 is where it burst. But who sent an empty list? The callers below tell you.

*Where it breaks* and *where the mistake is* are often two different places.

## Errors in Flutter

Flutter draws a box around its message:

```text
══╡ EXCEPTION CAUGHT BY WIDGETS LIBRARY ╞══════════
The following assertion was thrown building Price(dirty):
…
The relevant error-causing widget was:
  Price  Price:file:///…/lib/main.dart:31:14
```

Look for **The relevant error-causing widget was**. It names your widget, file and line. Only the first error counts: the ones after it are often just echoes.

A widget that fails in `build` shows as a **red screen** in debug mode, and as a plain grey box in release.

## A method that always works

1. **Read** the first line aloud. All of it.
2. **Repeat** it: find the shortest way to make it happen again.
3. **Guess** one cause, and check it with a `print` or a breakpoint.
4. **Change one thing.** Look again. If it did not help, undo it.
5. Still stuck? Search for the message without your own names, or look into the [error guide](#/errors) of this site.

:::tip Ask for help so that people can answer
Give the whole message, the shortest code that shows it, what you expected, and the output of `flutter doctor -v`. While writing this down, half of all bugs find themselves.
:::

@exercise trace
