// Press "Step through" and watch the call stack grow and shrink.
int calls = 0;

int fib(int n) {
  calls++;
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}

void main() {
  print('fib(5) = ${fib(5)}');
  print('It took $calls calls.');
}
