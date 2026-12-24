double cheapest(List<double> prices) => (prices..sort()).first;

String report(String shop, List<double> prices) =>
    '$shop starts at ${cheapest(prices)}';

void main() {
  print(report('Corner shop', [4.5, 3.2, 9.9]));
  print(report('New shop', []));
}
