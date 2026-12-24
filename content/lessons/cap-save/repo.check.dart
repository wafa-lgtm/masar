import 'dart:convert';

import 'check.dart';
import 'main.dart' as user;

const walk = user.Habit(id: '7', name: 'Walk', done: {'2026-12-23', '2026-12-24'});

void main() => check([
  () => sameJson(() => jsonEncode(walk.toJson()), '{"id":"7","name":"Walk","done":["2026-12-23","2026-12-24"]}'),
  () async {
    final repository = user.HabitRepository(user.MemoryStore());
    await repository.save([walk, const user.Habit(id: '8', name: 'Read')]);
    final back = await repository.load();
    return same([for (final h in back) [h.id, h.name, h.done.toList()]], [
      ['7', 'Walk', ['2026-12-23', '2026-12-24']],
      ['8', 'Read', <String>[]],
    ]);
  },
  () async => same((await user.HabitRepository(user.MemoryStore()).load()).length, 0),
  () async => same((await user.HabitRepository(user.MemoryStore()..text = '[{"id":').load()).length, 0),
]);

Object sameJson(String Function() run, String expected) {
  final got = jsonDecode(run()) as Map<String, dynamic>;
  return same(got, jsonDecode(expected));
}
