# Writing the course

Everything a learner reads is under `content/`. You never touch the site's code to add a lesson.

```
content/
  course.yaml          the lines and the order of the lessons
  lessons/<id>/
    en.md  ar.md       the text, in both languages
    quiz.yaml          the questions at the end
    exercises.yaml     titles, tasks, hints and names of the checks
    *.dart             sample programs and exercise files
  lab/                 the debug lab, same format as exercises
  examples/            programs for the playground
  harness/             the small library that check files use
  languages.yaml       the page about other languages
  resources.yaml       the page about certificates and resources
```

## Add a lesson

1. Make a folder in `content/lessons/`. Its name is the lesson's id and its address.
2. Add the id to a line in `content/course.yaml`.
3. Write `en.md` and `ar.md`. Each starts with:

   ```yaml
   ---
   title: Lists
   summary: One sentence for the map and the search.
   minutes: 12
   ---
   ```

4. Add `quiz.yaml`, and an exercise if the topic needs practice.
5. Run `npm run check:content`, then `npm run check:exercises -- <id>`.

The text is Markdown, plus these lines:

| Line | Result |
|---|---|
| `@run file.dart` | A program the reader can run and edit |
| `@show file.dart` | The same program, only to read |
| `@exercise id` | An exercise from `exercises.yaml` |
| `:::note Title` … `:::` | A box. Also `tip`, `warn` and `deep` |
| `:::os windows` … `:::` | Text for one system. Neighbours become tabs |

Link inside the site with `[text](#/learn/layout)`.

Use the same sample files in both languages, so a program is only ever fixed once. If a sample must throw because the lesson is about that error, put `// expect: error` in it.

## Write a question

```yaml
- q: { en: 'What does `late` promise?', ar: 'بماذا تعد `late`؟' }
  options:
    - { en: 'A value before the first read', ar: 'قيمة قبل أول قراءة' }
    - { en: 'A value that never changes', ar: 'قيمة لا تتغير أبدًا' }
  answer: 0
  why: { en: 'Reading it earlier throws.', ar: 'القراءة قبل ذلك ترمي خطأ.' }
```

`answer` counts from 0. Put a text with a comma in quotes. Without them YAML cuts it at the comma, and `check:content` tells you so.

Learners meet a question again in Review, by lesson id and position. When you change a quiz, add new questions at the end.

## Write an exercise

An exercise `tasks` has an entry in `exercises.yaml` and three files:

| File | What it is |
|---|---|
| `tasks.start.dart` | What the learner gets. It must fail at least one check |
| `tasks.solution.dart` | A full answer. It must pass every check |
| `tasks.check.dart` | The checks, in the order of `checks:` in the YAML |

A check returns `want(condition, message)` or `same(actual, expected)`. The message is what the learner reads when it fails, so say what was found.

Dart:

```dart
import 'check.dart';
import 'main.dart' as user;

void main() => check([
  () => same(user.total([2, 3]), 5),
  () async => same(await output(user.main), ['5']),
]);
```

Flutter, with a real app on a real stage:

```dart
import 'package:material_ui/material_ui.dart';
import 'main.dart' as user;
import 'ui.dart';

void main() => checkApp(user.main, [
  () => want(hasText('0'), 'Texts: ${texts()}'),
  () async { await tap('Add'); return want(hasText('1'), 'Texts: ${texts()}'); },
]);
```

`content/harness/ui.dart` lists the helpers: finding widgets and texts, tapping and typing.

Check what the program does, not how it is written. Many answers are right.

## Lab bugs and playground examples

A lab bug is an exercise in `content/lab/lab.yaml` with a `level` from 1 to 3 and a `topic`. The start file must compile unless the bug is a compile error, and it should fail the way real programs fail.

A playground example is one file in `content/examples/`, plus one line for its title in `src/pages/Playground.tsx`.

## Explain a new error

The explanations are the `ADVICE` list in `src/smart/coach.ts`. Each has a pattern for the message, what it means, how to fix it, and the lesson to read, in both languages. The error guide lists it by itself.

## Upgrade Flutter

1. Upgrade Flutter on your computer.
2. Run `npm run setup -- --force` to rebuild the compilers in the page.
3. Run both checks. They show every program the new version breaks.
4. Change the version in `.github/workflows/deploy.yml`, in the README, and in the lessons that show it.
