import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: BookList()));

const books = ['Dune', 'Emma', 'Hamlet'];

class BookList extends StatelessWidget {
  const BookList({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Books')),
      body: ListView(
        children: [
          for (final book in books)
            ListTile(
              title: Text(book),
              trailing: const Icon(Icons.chevron_right),
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(builder: (context) => BookPage(title: book)),
              ),
            ),
        ],
      ),
    );
  }
}

class BookPage extends StatelessWidget {
  const BookPage({super.key, required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(title)),
      body: Center(
        child: FilledButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('Back to the list'),
        ),
      ),
    );
  }
}
