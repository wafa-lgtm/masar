import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Music()));

final library = [
  for (var i = 2000; i > 0; i--) 'Song ${i.toString().padLeft(4, '0')}',
];

int sortCount = 0;

List<String> sortSongs(List<String> songs) {
  sortCount++;
  return [...songs]..sort();
}

class Music extends StatefulWidget {
  const Music({super.key});

  @override
  State<Music> createState() => _MusicState();
}

class _MusicState extends State<Music> {
  bool liked = false;

  @override
  Widget build(BuildContext context) {
    final songs = sortSongs(library);
    return Scaffold(
      appBar: AppBar(
        title: const Text('Music'),
        actions: [
          IconButton(
            onPressed: () => setState(() => liked = !liked),
            icon: Icon(liked ? Icons.favorite : Icons.favorite_border),
          ),
        ],
      ),
      body: SingleChildScrollView(
        child: Column(children: [for (final s in songs) SongRow(s)]),
      ),
    );
  }
}

class SongRow extends StatelessWidget {
  const SongRow(this.name, {super.key});

  final String name;

  @override
  Widget build(BuildContext context) => ListTile(title: Text(name));
}
