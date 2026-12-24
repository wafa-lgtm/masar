int longestStreak(List<bool> days) {
  var best = 0;
  var current = 0;
  for (final practised in days) {
    if (practised) {
      current++;
      if (current > best) best = current;
    } else {
      current = 0;
    }
  }
  return best;
}

void main() {
  print(longestStreak([true, true, true, false, true]));
}
