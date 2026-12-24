import 'check.dart';
import 'main.dart' as user;

final today = DateTime(2026, 3, 1, 21, 30);
user.Habit on(List<String> days) => user.Habit(id: '1', name: 'Walk', done: {...days});

void main() => check([
  () => same([on(['2026-03-01']).isDone(today), on(['2026-02-28']).isDone(today)], [true, false]),
  () {
    const before = user.Habit(id: '1', name: 'Walk');
    final after = before.toggled(today);
    final again = after.toggled(today);
    return same([before.done.length, after.done.toList(), again.done.length, after.name], [0, ['2026-03-01'], 0, 'Walk']);
  },
  () => same(on(['2026-02-27', '2026-02-28', '2026-03-01']).streak(today), 3),
  () => same(on(['2026-02-27', '2026-02-28']).streak(today), 2),
  () => same([on([]).streak(today), on(['2026-02-20', '2026-02-27']).streak(today)], [0, 0]),
]);
