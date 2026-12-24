List<String> buildList(int count, String Function(int) make) {
  // Add the named parameter, then build the list.
  return [];
}

void main() {
  print(buildList(3, (i) => 'Row $i'));
}
