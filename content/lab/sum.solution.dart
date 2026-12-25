int _number(String text) => int.tryParse(text.trim()) ?? 0;

String add(String a, String b) => 'Sum: ${_number(a) + _number(b)}';

void main() {
  print(add('10', '20'));
}
