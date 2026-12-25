class Place {
  Place(this.x, this.y);
  final int x;
  final int y;

  @override
  bool operator ==(Object other) => other is Place && other.x == x && other.y == y;

  @override
  int get hashCode => Object.hash(x, y);

  @override
  String toString() => '($x, $y)';
}

void main() {
  final visited = {Place(1, 1), Place(2, 3)};
  visited.add(Place(2, 3));
  print(visited);
  print('Been to (2, 3): ${visited.contains(Place(2, 3))}');
}
