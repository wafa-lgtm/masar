import 'package:material_ui/material_ui.dart';

void main() => runApp(
  MaterialApp(theme: ThemeData.dark(), home: const Calculator()),
);

class Calculator extends StatefulWidget {
  const Calculator({super.key});

  @override
  State<Calculator> createState() => _CalculatorState();
}

class _CalculatorState extends State<Calculator> {
  String _shown = '0';
  double? _first;
  String? _operator;
  bool _fresh = true;

  void _press(String key) => setState(() {
    switch (key) {
      case 'C':
        _shown = '0';
        _first = null;
        _operator = null;
        _fresh = true;
      case '+' || '−' || '×' || '÷':
        _calculate();
        _first = double.parse(_shown);
        _operator = key;
        _fresh = true;
      case '=':
        _calculate();
        _first = null;
        _operator = null;
        _fresh = true;
      case '.' when !_fresh && _shown.contains('.'):
        break;
      default:
        _shown = _fresh ? (key == '.' ? '0.' : key) : _shown + key;
        _fresh = false;
    }
  });

  void _calculate() {
    final a = _first, op = _operator;
    if (a == null || op == null || _fresh) return;
    final b = double.parse(_shown);
    final result = switch (op) {
      '+' => a + b,
      '−' => a - b,
      '×' => a * b,
      _ => a / b,
    };
    _shown = result == result.roundToDouble() && result.abs() < 1e12
        ? result.toStringAsFixed(0)
        : result.toStringAsPrecision(8);
  }

  @override
  Widget build(BuildContext context) {
    const rows = [
      ['7', '8', '9', '÷'],
      ['4', '5', '6', '×'],
      ['1', '2', '3', '−'],
      ['C', '0', '.', '+'],
    ];
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(12),
          child: Column(
            children: [
              Expanded(
                child: Align(
                  alignment: Alignment.bottomRight,
                  child: FittedBox(
                    child: Text(_shown, style: const TextStyle(fontSize: 72)),
                  ),
                ),
              ),
              for (final row in rows)
                Expanded(
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      for (final key in row)
                        Expanded(
                          child: Padding(
                            padding: const EdgeInsets.all(4),
                            child: FilledButton.tonal(
                              onPressed: () => _press(key),
                              child: Text(key, style: const TextStyle(fontSize: 24)),
                            ),
                          ),
                        ),
                    ],
                  ),
                ),
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.all(4),
                  child: SizedBox.expand(
                    child: FilledButton(
                      onPressed: () => _press('='),
                      child: const Text('=', style: TextStyle(fontSize: 24)),
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
