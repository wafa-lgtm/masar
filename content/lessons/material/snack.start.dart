import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Album()));

class Album extends StatefulWidget {
  const Album({super.key});

  @override
  State<Album> createState() => _AlbumState();
}

class _AlbumState extends State<Album> {
  int photos = 12;

  Future<void> _delete() async {
    setState(() => photos = 0);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Album'),
        actions: [
          IconButton(onPressed: _delete, icon: const Icon(Icons.delete)),
        ],
      ),
      body: Center(child: Text('$photos photos')),
    );
  }
}
