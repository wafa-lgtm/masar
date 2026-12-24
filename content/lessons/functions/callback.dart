String shout(String text) => '${text.toUpperCase()}!';

void printAll(List<String> items, String Function(String) change) {
  for (final item in items) {
    print(change(item));
  }
}

void main() {
  final names = ['rana', 'adam'];
  printAll(names, shout);
  printAll(names, (name) => 'Hi $name');
}
