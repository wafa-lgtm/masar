---
title: The plan
summary: What you will build in this line, and how to cut it into small steps.
minutes: 6
---
You know the parts. Now you put them together into one whole app: **Habits**, a small tracker. You tick what you did today, and it counts how many days in a row you kept it up.

It is small enough to finish, and it contains everything a big app has: data, rules, screens, saving, and a release.

## Start with sentences, not with code

1. I see my habits for today.
2. I add a habit.
3. I tick it off, or take the tick back.
4. I see how many days in a row I did it.
5. I delete a habit, and can undo that.
6. Everything is still there tomorrow.

Whatever is not on this list gets built **later**: reminders, statistics, an account. A short list is what makes projects finish.

## Then the data

What must the app remember? For each habit an id, a name, and **the days on which it was done**.

The streak is *not* on the list. It follows from the days. What can be calculated should not be stored, because stored numbers go wrong sooner or later.

## Then a prototype

One screen, fixed data, no logic. It costs ten minutes, and shows what words cannot:

@run prototype.dart

Change it to your taste: another colour, other words, a bigger row. This is the cheapest moment for ideas.

## The order of work

| Step | You build | You use |
|---|---|---|
| 2 | The rules, without any screen | Classes, sets, tests |
| 3 | The screen | Widgets, state, dialogs |
| 4 | Saving | JSON, async, a repository |
| 5 | The last ten percent, and the release | Themes, undo, publishing |

**From the inside out**: rules first, screens after. Rules without a screen can be tested in seconds.

## On your computer

Make the project now, and copy your solutions over after each step:

```bash
flutter create --org com.yourname habits
```

```bash
cd habits && git init && git add . && git commit -m "New project"
```

Commit after each step. Then you can always go back to something that worked.
