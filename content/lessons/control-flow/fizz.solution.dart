List<String> stops(int last) {
  final result = <String>[];
  for (var i = 1; i <= last; i++) {
    if (i % 15 == 0) {
      result.add('Station');
    } else if (i % 5 == 0) {
      result.add('Park');
    } else if (i % 3 == 0) {
      result.add('Cafe');
    } else {
      result.add('$i');
    }
  }
  return result;
}

void main() {
  print(stops(15));
}
