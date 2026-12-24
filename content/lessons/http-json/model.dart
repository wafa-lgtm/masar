import 'dart:convert';

const answer = '''
[
  {"id": 1, "title": "Dune", "rating": 4.5, "tags": ["space", "classic"]},
  {"id": 2, "title": "Emma", "rating": 4}
]
''';

class Book {
  const Book({required this.id, required this.title, required this.rating, this.tags = const []});

  final int id;
  final String title;
  final double rating;
  final List<String> tags;

  factory Book.fromJson(Map<String, dynamic> json) => Book(
    id: json['id'] as int,
    title: json['title'] as String,
    rating: (json['rating'] as num).toDouble(),
    tags: [...?(json['tags'] as List<dynamic>?)?.cast<String>()],
  );

  Map<String, dynamic> toJson() =>
      {'id': id, 'title': title, 'rating': rating, 'tags': tags};
}

void main() {
  final data = jsonDecode(answer) as List<dynamic>;
  final books = [
    for (final item in data) Book.fromJson(item as Map<String, dynamic>),
  ];
  for (final b in books) {
    print('${b.title}: ${b.rating} ${b.tags}');
  }
  print(jsonEncode(books.first));
}
