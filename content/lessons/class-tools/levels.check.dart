import 'check.dart';
import 'main.dart';

void main() => check([
  () => same([for (final p in Priority.values) '${p.name} ${p.weight}'], ['low 1', 'normal 2', 'high 3']),
  () => same([[Priority.low, Priority.high, Priority.normal].highest, [Priority.low, Priority.normal].highest], [Priority.high, Priority.normal]),
  () => same(<Priority>[].highest, Priority.low),
]);
