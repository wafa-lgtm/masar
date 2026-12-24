String dayKey(DateTime day) => day.toIso8601String().substring(0, 10);

DateTime dayBefore(DateTime day) => DateTime(day.year, day.month, day.day - 1);

class Habit {
  const Habit({required this.id, required this.name, this.done = const {}});

  final String id;
  final String name;

  /// The days on which it was done, such as '2026-12-24'.
  final Set<String> done;

  bool isDone(DateTime day) => false;

  Habit toggled(DateTime day) => this;

  int streak(DateTime today) => -1;
}

void main() {
  final today = DateTime(2026, 12, 24);
  var read = const Habit(id: '1', name: 'Read 10 pages');
  read = read.toggled(DateTime(2026, 12, 22)).toggled(DateTime(2026, 12, 23));
  print('Streak in the morning: ${read.streak(today)}');
  read = read.toggled(today);
  print('Streak in the evening: ${read.streak(today)}');
}
