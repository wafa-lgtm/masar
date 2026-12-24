bool isDebug() {
  var debug = false;
  // In release mode this whole line does not exist.
  assert(debug = true);
  return debug;
}

void main() {
  print('assert is checked: ${isDebug()}');

  // JavaScript has only one kind of number. That is how a program can tell.
  print('Compiled to JavaScript: ${identical(1, 1.0)}');

  const api = String.fromEnvironment('API_URL', defaultValue: 'not set');
  print('API_URL: $api');
}
