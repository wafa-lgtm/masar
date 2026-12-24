class StudyTimer {
  final int minutes;
  int left;

  StudyTimer({required this.minutes}) : left = minutes;

  bool get isDone => left == 0;

  void tick() {
    if (left > 0) left--;
  }
}

void main() {
  final timer = StudyTimer(minutes: 2);
  timer.tick();
  print(timer.left);
}
