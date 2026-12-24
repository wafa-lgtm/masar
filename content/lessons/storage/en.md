---
title: Saving data
summary: From one small setting to a database in the cloud.
minutes: 10
---
Variables are gone when the app closes. Where should data live? It depends on what it is:

| Data | Good place | Package |
|---|---|---|
| A few settings: language, dark mode | Key and value | `shared_preferences` |
| Passwords and login tokens | The system’s safe | `flutter_secure_storage` |
| Lists with search and sorting: notes, orders | SQLite, a database in one file | `drift`, `sqflite` |
| Objects without relations, very fast | A key-value database | `hive_ce` |
| Photos, PDFs, exports | Files | `path_provider` |
| Data for several devices or people | The cloud | Firebase, Supabase, your own server |

## Small settings

```dart
final prefs = SharedPreferencesAsync();

await prefs.setBool('dark', true);
final dark = await prefs.getBool('dark') ?? false;
```

The first time there is nothing, so always plan for `null`. A small list of objects can go in as one JSON text. The project at the end of this course does so.

## A database with drift

You describe tables as classes. Drift writes the SQL, and the compiler checks your queries:

```dart
class Notes extends Table {
  IntColumn get id => integer().autoIncrement()();
  TextColumn get body => text()();
  DateTimeColumn get createdAt => dateTime()();
}

Stream<List<Note>> watchNotes() =>
    (select(notes)..orderBy([(n) => OrderingTerm.desc(n.createdAt)])).watch();
```

`watch()` gives a stream. Connect it to a `StreamBuilder`, and the screen follows the database by itself.

When you change a table later, people have old data on their phones. Raise `schemaVersion` and write a **migration** that carries it over. Test that before you release.

## The cloud

**Firebase** by Google gives you login, a database, files and push messages without a server of your own. Its database Firestore stores documents and sends every change to all devices. **Supabase** offers something similar on top of Postgres, and is open source. Both have a free level to learn with.

With either one, the **security rules** decide who may read what. The rule “everyone may read and write” is for the first hour only.

## Hide where the data comes from

Put storage behind a small class. The screens ask that class, and never know what is inside:

@run repository.dart

Tomorrow you replace the inside with SQLite, and no screen changes. In tests you use the version in memory.

@exercise save
