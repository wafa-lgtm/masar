import 'package:material_ui/material_ui.dart';

/// Stands in for a real server: waits, and fails every second time.
int _calls = 0;
Future<List<String>> fetchBooks() async {
  _calls++;
  await Future.delayed(const Duration(seconds: 1));
  if (_calls.isOdd) throw Exception('No connection');
  return ['Dune', 'Emma', 'Hamlet'];
}

void main() => runApp(const MaterialApp(home: Books()));

class Books extends StatefulWidget {
  const Books({super.key});

  @override
  State<Books> createState() => _BooksState();
}

class _BooksState extends State<Books> {
  late Future<List<String>> _books;

  @override
  void initState() {
    super.initState();
    _books = fetchBooks();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Books')),
      body: FutureBuilder(
        future: _books,
        builder: (context, snapshot) {
          if (snapshot.connectionState != ConnectionState.done) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) {
            return Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                spacing: 12,
                children: [
                  const Text('The books could not be loaded.'),
                  FilledButton(
                    onPressed: () => setState(() {
                      _books = fetchBooks();
                    }),
                    child: const Text('Try again'),
                  ),
                ],
              ),
            );
          }
          return ListView(
            children: [for (final b in snapshot.data!) ListTile(title: Text(b))],
          );
        },
      ),
    );
  }
}
