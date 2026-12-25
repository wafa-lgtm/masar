import 'package:material_ui/material_ui.dart';

void main() => runApp(
  MaterialApp(
    theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple)),
    home: const Game(),
  ),
);

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

class Game extends StatefulWidget {
  const Game({super.key});

  @override
  State<Game> createState() => _GameState();
}

class _GameState extends State<Game> {
  List<String> _board = List.filled(9, '');

  String get _player => _board.where((c) => c.isNotEmpty).length.isEven ? 'X' : 'O';

  List<int>? get _winning {
    for (final line in lines) {
      final [a, b, c] = line;
      if (_board[a].isNotEmpty && _board[a] == _board[b] && _board[b] == _board[c]) {
        return line;
      }
    }
    return null;
  }

  void _play(int i) {
    if (_board[i].isNotEmpty || _winning != null) return;
    setState(() => _board[i] = _player);
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final winning = _winning;
    final message = winning != null
        ? '${_board[winning.first]} wins!'
        : _board.every((c) => c.isNotEmpty)
        ? 'A draw'
        : '$_player to play';
    return Scaffold(
      body: SafeArea(
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 420),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              spacing: 16,
              children: [
                Text(message, style: Theme.of(context).textTheme.headlineMedium),
                Flexible(
                  child: AspectRatio(
                    aspectRatio: 1,
                    child: GridView.count(
                      crossAxisCount: 3,
                      padding: const EdgeInsets.all(16),
                      mainAxisSpacing: 8,
                      crossAxisSpacing: 8,
                      physics: const NeverScrollableScrollPhysics(),
                      children: [
                        for (var i = 0; i < 9; i++)
                          Material(
                            borderRadius: BorderRadius.circular(16),
                            color: winning != null && winning.contains(i)
                                ? colors.primaryContainer
                                : colors.surfaceContainerHighest,
                            child: InkWell(
                              borderRadius: BorderRadius.circular(16),
                              onTap: () => _play(i),
                              child: Center(
                                child: Text(
                                  _board[i],
                                  style: const TextStyle(fontSize: 48, fontWeight: FontWeight.bold),
                                ),
                              ),
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
                FilledButton(
                  onPressed: () => setState(() => _board = List.filled(9, '')),
                  child: const Text('New game'),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
