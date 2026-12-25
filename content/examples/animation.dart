import 'dart:math';

import 'package:material_ui/material_ui.dart';

void main() => runApp(const MaterialApp(home: Scaffold(body: Orbits())));

class Orbits extends StatefulWidget {
  const Orbits({super.key});

  @override
  State<Orbits> createState() => _OrbitsState();
}

class _OrbitsState extends State<Orbits> with SingleTickerProviderStateMixin {
  late final _time = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 12),
  )..repeat();

  @override
  void dispose() {
    _time.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SizedBox.expand(child: CustomPaint(painter: OrbitPainter(_time)));
  }
}

/// Draws by hand. Change the numbers and press Hot reload.
class OrbitPainter extends CustomPainter {
  OrbitPainter(this.time) : super(repaint: time);

  final Animation<double> time;

  @override
  void paint(Canvas canvas, Size size) {
    canvas.drawRect(Offset.zero & size, Paint()..color = const Color(0xff101418));
    final center = size.center(Offset.zero);
    final unit = size.shortestSide / 12;

    canvas.drawCircle(center, unit * 0.9, Paint()..color = Colors.amber);
    for (var i = 1; i <= 4; i++) {
      final radius = unit * (i * 1.15 + 0.9);
      canvas.drawCircle(
        center,
        radius,
        Paint()
          ..style = PaintingStyle.stroke
          ..color = Colors.white24,
      );
      final angle = time.value * 2 * pi * (5 - i);
      canvas.drawCircle(
        center + Offset(cos(angle), sin(angle)) * radius,
        unit * 0.35,
        Paint()..color = HSVColor.fromAHSV(1, i * 80, 0.6, 1).toColor(),
      );
    }
  }

  @override
  bool shouldRepaint(OrbitPainter oldDelegate) => true;
}
