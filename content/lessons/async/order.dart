Future<String> ask(String question) async {
  print('Asking: $question');
  await Future.delayed(const Duration(milliseconds: 600));
  return '42';
}

Future<void> main() async {
  final answer = ask('What is 6 x 7?');
  print('Meanwhile, the app keeps working');
  print('Got ${await answer}');
}
