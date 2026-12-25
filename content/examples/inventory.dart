// Records, sealed classes and patterns at work.
sealed class Change {}

class Bought extends Change {
  Bought(this.item, this.count);
  final String item;
  final int count;
}

class Sold extends Change {
  Sold(this.item, this.count);
  final String item;
  final int count;
}

class Counted extends Change {
  Counted(this.stock);
  final Map<String, int> stock;
}

Map<String, int> apply(Map<String, int> stock, Change change) => switch (change) {
  Bought(:final item, :final count) => {...stock, item: (stock[item] ?? 0) + count},
  Sold(:final item, :final count) when (stock[item] ?? 0) >= count => {
    ...stock,
    item: stock[item]! - count,
  },
  Sold(:final item) => throw StateError('Not enough $item'),
  Counted(stock: final counted) => counted,
};

void main() {
  var stock = <String, int>{};
  for (final change in [
    Counted({'tea': 4}),
    Bought('honey', 10),
    Sold('tea', 3),
    Sold('honey', 2),
  ]) {
    stock = apply(stock, change);
    print(stock);
  }

  final (total, kinds) = (
    stock.values.fold(0, (a, b) => a + b),
    stock.length,
  );
  print('$total things of $kinds kinds');

  try {
    apply(stock, Sold('tea', 99));
  } on StateError catch (e) {
    print(e.message);
  }
}
