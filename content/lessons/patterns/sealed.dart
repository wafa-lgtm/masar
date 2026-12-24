sealed class Result {}

class Loading extends Result {}

class Loaded extends Result {
  final List<String> items;
  Loaded(this.items);
}

class Failed extends Result {
  final String reason;
  Failed(this.reason);
}

String show(Result r) => switch (r) {
  Loading() => 'Please wait…',
  Loaded(items: []) => 'Nothing here yet',
  Loaded(:final items) => 'You have ${items.length} items',
  Failed(:final reason) => 'Sorry: $reason',
};

void main() {
  final results = [Loading(), Loaded([]), Loaded(['a', 'b']), Failed('no network')];
  for (final r in results) {
    print(show(r));
  }
}
