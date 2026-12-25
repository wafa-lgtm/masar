import 'package:material_ui/material_ui.dart';

void main() => runApp(const ArabicApp());

class ArabicApp extends StatefulWidget {
  const ArabicApp({super.key});

  @override
  State<ArabicApp> createState() => _ArabicAppState();
}

class _ArabicAppState extends State<ArabicApp> {
  bool arabic = true;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.brown)),
      // In a real app, flutter_localizations sets the direction for you.
      builder: (context, child) => Directionality(
        textDirection: arabic ? TextDirection.rtl : TextDirection.ltr,
        child: child!,
      ),
      home: Scaffold(
        appBar: AppBar(
          leading: const Icon(Icons.coffee),
          title: Text(arabic ? 'المقهى' : 'The café'),
          actions: [
            TextButton(
              onPressed: () => setState(() => arabic = !arabic),
              child: Text(arabic ? 'English' : 'العربية'),
            ),
          ],
        ),
        body: ListView(
          children: [
            for (final (ar, en, price) in const [
              ('قهوة عربية', 'Arabic coffee', 12),
              ('شاي بالنعناع', 'Mint tea', 8),
              ('كعكة التمر', 'Date cake', 15),
            ])
              ListTile(
                contentPadding: const EdgeInsetsDirectional.only(start: 24, end: 12),
                title: Text(arabic ? ar : en),
                trailing: Text('$price'),
              ),
          ],
        ),
      ),
    );
  }
}
