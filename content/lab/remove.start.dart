class Food {
  Food(this.name, this.daysLeft);
  final String name;
  final int daysLeft;
}

void dropExpired(List<Food> fridge) {
  for (final food in fridge) {
    if (food.daysLeft <= 0) fridge.remove(food);
  }
}

void main() {
  final fridge = [Food('Milk', 0), Food('Cheese', 9), Food('Fish', 0), Food('Eggs', 5)];
  dropExpired(fridge);
  print(fridge.map((f) => f.name).toList());
}
