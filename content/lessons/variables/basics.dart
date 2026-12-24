void main() {
  final name = 'Layla'; // String
  var steps = 4200; // int
  const goal = 10000;
  double percent = steps / goal * 100;

  print('$name walked $steps steps.');
  print('That is $percent% of the goal.');

  steps += 1800;
  percent = steps / goal * 100;
  final left = goal - steps;
  print('Now $percent%. Only $left to go.');
}
