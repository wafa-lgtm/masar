class Place {
  Place(this.x, this.y);
  final int x;
  final int y;

  @override
  String toString() => '($x, $y)';
}

void main() {
  final visited = {Place(1, 1), Place(2, 3)};
  visited.add(Place(2, 3));
  print(visited);
  print('Been to (2, 3): ${visited.contains(Place(2, 3))}');
}
