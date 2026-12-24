String dayKey(DateTime day) => day.toIso8601String().substring(0, 10);

DateTime dayBefore(DateTime day) => DateTime(day.year, day.month, day.day - 1);

class Habit {
  const Habit({required this.id, required this.name, this.done = const {}});

  final String id;
  final String name;

  /// The days on which it was done, such as '2026-12-24'.
  final Set<String> done;

  bool isDone(DateTime day) => done.contains(dayKey(day));

  Habit toggled(DateTime day) {
    final key = dayKey(day);
    return Habit(
      id: id,
      name: name,
      done: isDone(day) ? ({...done}..remove(key)) : {...done, key},
    );
  }

  /// Days in a row up to today. A day that is not over yet breaks nothing.
  int streak(DateTime today) {
    var day = isDone(today) ? today : dayBefore(today);
    var count = 0;
    while (isDone(day)) {
      count++;
      day = dayBefore(day);
    }
    return count;
  }
}

void main() {
  final today = DateTime(2026, 12, 24);
  var read = const Habit(id: '1', name: 'Read 10 pages');
  read = read.toggled(DateTime(2026, 12, 22)).toggled(DateTime(2026, 12, 23));
  print('Streak in the morning: ${read.streak(today)}');
  read = read.toggled(today);
  print('Streak in the evening: ${read.streak(today)}');
}
