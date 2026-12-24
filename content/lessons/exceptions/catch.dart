int readAge(String text) {
  final age = int.parse(text);
  if (age < 0) throw ArgumentError('Age cannot be negative');
  return age;
}

void main() {
  for (final text in ['20', 'twenty', '-3']) {
    try {
      print('Age: ${readAge(text)}');
    } on FormatException {
      print('"$text" is not a number');
    } catch (e) {
      print('Problem: $e');
    } finally {
      print('--');
    }
  }
}
