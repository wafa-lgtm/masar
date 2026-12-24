void test(String name, void Function() body) {
  try {
    body();
    print('✓ $name');
  } catch (e) {
    print('✗ $name\n  $e');
  }
}

void expect(Object? actual, Object? wanted) {
  if (actual != wanted) throw 'Expected: $wanted\n  Actual:   $actual';
}

// The code under test. One of its rules is wrong.
int shipping(int total) => total > 50 ? 0 : 5;

void main() {
  test('small orders pay 5', () => expect(shipping(20), 5));
  test('large orders are free', () => expect(shipping(80), 0));
  test('exactly 50 is free', () => expect(shipping(50), 0));
}
