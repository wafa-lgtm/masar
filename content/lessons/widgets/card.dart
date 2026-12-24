import 'package:material_ui/material_ui.dart';

void main() => runApp(
  const MaterialApp(
    home: Scaffold(
      body: Center(
        child: PersonCard(name: 'Amal Nasser', job: 'Architect'),
      ),
    ),
  ),
);

class PersonCard extends StatelessWidget {
  const PersonCard({super.key, required this.name, required this.job});

  final String name;
  final String job;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.indigo.shade50,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          const Icon(Icons.person, size: 48, color: Colors.indigo),
          const SizedBox(width: 16),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(name, style: Theme.of(context).textTheme.titleLarge),
              Text(job),
            ],
          ),
        ],
      ),
    );
  }
}
