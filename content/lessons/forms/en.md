---
title: Text fields and forms
summary: Read what people type, check it, and tell them kindly what is wrong.
minutes: 10
---
For one field, read the value as it changes:

```dart
TextField(
  decoration: const InputDecoration(labelText: 'Search'),
  onChanged: (text) => setState(() => _query = text),
)
```

To read, set or clear the text at any moment, use a **controller**. Create it once, dispose of it at the end:

```dart
final _name = TextEditingController();

_name.text        // read
_name.clear();    // empty
```

## A form with several fields

A `Form` checks all its fields together:

@run signup.dart

Press the button with empty fields, then fill them in.

- Each `validator` returns a message, or `null` when all is well.
- `_form.currentState!.validate()` runs them all, shows the messages, and says `true` or `false`. The `!` is safe here, because the form is on the screen.
- `GlobalKey<FormState>` is the handle through which the button reaches the form.

## Make typing pleasant

| Setting | Effect |
|---|---|
| `keyboardType: TextInputType.emailAddress` | The keyboard shows `@` |
| `textInputAction: TextInputAction.next` | Enter goes to the next field |
| `obscureText: true` | Hides a password |
| `autofillHints: [AutofillHints.email]` | The phone offers to fill it in |
| `autovalidateMode: AutovalidateMode.onUserInteraction` | Messages follow while typing |

Good messages say what to do: “Enter an address like name@mail.com”, not “Invalid input”. And check again on the server. Whatever runs on a phone can be changed by its owner.

:::warn The keyboard covers half the screen
Put the form into a `ListView` or `SingleChildScrollView`. Without that you get an overflow the moment the keyboard opens.
:::

@exercise search
