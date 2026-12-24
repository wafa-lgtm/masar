int longestStreak(List<bool> days) {
  var best = 0;
  var current = 0;
  for (final practised in days) {
    if (practised) {
      current++;
    } else {
      if (current > best) best = current;
      current = 1;
    }
  }
  return current;
}

void main() {
  print(longestStreak([true, true, true, false, true]));
}
