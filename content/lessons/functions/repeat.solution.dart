List<String> buildList(
  int count,
  String Function(int) make, {
  bool reversed = false,
}) {
  final rows = [for (var i = 0; i < count; i++) make(i)];
  return reversed ? rows.reversed.toList() : rows;
}

void main() {
  print(buildList(3, (i) => 'Row $i'));
}
