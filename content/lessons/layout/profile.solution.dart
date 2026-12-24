import 'package:material_ui/material_ui.dart';

void main() => runApp(
  const MaterialApp(home: Scaffold(body: SafeArea(child: MessageRow()))),
);

class MessageRow extends StatelessWidget {
  const MessageRow({super.key});

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.all(16),
      child: Row(
        children: [
          CircleAvatar(child: Text('S')),
          SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Salma', style: TextStyle(fontWeight: FontWeight.bold)),
                Text(
                  'Are we still meeting at the library tomorrow after the physics exam, or did you change your mind?',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
          SizedBox(width: 12),
          Text('09:41'),
        ],
      ),
    );
  }
}
