enum Priority {
  low(1),
  normal(2),
  high(3);

  const Priority(this.weight);
  final int weight;
}

extension Highest on List<Priority> {
  Priority get highest =>
      fold(Priority.low, (best, p) => p.weight > best.weight ? p : best);
}

void main() {
  print([Priority.normal, Priority.high, Priority.low].highest);
}
