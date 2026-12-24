// expect: error
// Which line bursts, and which line is to blame?

double cheapest(List<double> prices) => (prices..sort()).first;

String report(String shop, List<double> prices) =>
    '$shop starts at ${cheapest(prices)}';

void main() {
  print('Checking shops…');
  print(report('Corner shop', [4.5, 3.0, 9.9]));
  print(report('New shop', []));
  print('Done');
}
