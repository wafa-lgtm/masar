abstract interface class NoteStore {
  Future<List<String>> load();
  Future<void> save(List<String> notes);
}

/// For tests and samples. A second class could use SQLite.
class MemoryNoteStore implements NoteStore {
  List<String> _notes = [];

  @override
  Future<List<String>> load() async => [..._notes];

  @override
  Future<void> save(List<String> notes) async => _notes = [...notes];
}

class NotesModel {
  NotesModel(this._store);

  final NoteStore _store;
  List<String> notes = [];

  Future<void> open() async => notes = await _store.load();

  Future<void> add(String note) async {
    notes = [note, ...notes];
    await _store.save(notes);
  }
}

Future<void> main() async {
  final store = MemoryNoteStore();

  final first = NotesModel(store);
  await first.open();
  await first.add('Buy bread');
  await first.add('Call Hana');

  // The app closes and opens again: a new model, the same store.
  final second = NotesModel(store);
  print('Before loading: ${second.notes}');
  await second.open();
  print('After loading: ${second.notes}');
}
