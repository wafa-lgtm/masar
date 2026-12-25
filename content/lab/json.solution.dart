import 'dart:convert';

class Product {
  const Product(this.name, this.price);
  final String name;
  final double? price;

  factory Product.fromJson(Map<String, dynamic> json) =>
      Product(json['name'] as String, (json['price'] as num?)?.toDouble());
}

void main() {
  const answer = '[{"name": "Tea", "price": 12.5}, {"name": "Rice", "price": 12}, {"name": "Dates"}]';
  for (final item in jsonDecode(answer) as List<dynamic>) {
    final p = Product.fromJson(item as Map<String, dynamic>);
    print('${p.name}: ${p.price ?? 'ask in the shop'}');
  }
}
