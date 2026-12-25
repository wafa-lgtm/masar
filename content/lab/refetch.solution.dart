import 'package:material_ui/material_ui.dart';

int requests = 0;

Future<String> fetchQuote() async {
  requests++;
  print('Request number $requests');
  await Future.delayed(const Duration(milliseconds: 300));
  return 'Small steps every day';
}

void main() => runApp(const MaterialApp(home: QuotePage()));

class QuotePage extends StatefulWidget {
  const QuotePage({super.key});

  @override
  State<QuotePage> createState() => _QuotePageState();
}

class _QuotePageState extends State<QuotePage> {
  int likes = 0;
  late final _quote = fetchQuote();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('$likes likes')),
      body: Center(
        child: FutureBuilder(
          future: _quote,
          builder: (context, snapshot) {
            if (snapshot.connectionState != ConnectionState.done) {
              return const CircularProgressIndicator();
            }
            return Text(snapshot.data ?? 'Something went wrong');
          },
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => setState(() => likes++),
        child: const Icon(Icons.favorite),
      ),
    );
  }
}
