import 'package:material_ui/material_ui.dart';

void main() => runApp(MaterialApp(home: Trips(favorites: Favorites())));

class Favorites extends ChangeNotifier {
  final Set<String> _names = {};

  int get count => _names.length;

  bool contains(String name) => _names.contains(name);

  void toggle(String name) {
    if (!_names.add(name)) _names.remove(name);
    notifyListeners();
  }
}

class Trips extends StatelessWidget {
  const Trips({super.key, required this.favorites});

  final Favorites favorites;

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: favorites,
      builder: (context, child) => Scaffold(
        appBar: AppBar(title: Text('Favorites: ${favorites.count}')),
        body: ListView(
          children: [
            for (final name in ['Petra', 'Luxor', 'Fez'])
              ListTile(
                title: Text(name),
                trailing: Icon(
                  favorites.contains(name) ? Icons.favorite : Icons.favorite_border,
                ),
                onTap: () => favorites.toggle(name),
              ),
          ],
        ),
      ),
    );
  }
}
