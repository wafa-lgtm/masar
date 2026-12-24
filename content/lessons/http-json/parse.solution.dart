import 'dart:convert';

class Day {
  const Day(this.name, this.max);
  final String name;
  final double max;

  factory Day.fromJson(Map<String, dynamic> json) =>
      Day(json['day'] as String, (json['max'] as num).toDouble());
}

class Weather {
  const Weather(this.city, this.days);
  final String city;
  final List<Day> days;

  factory Weather.fromJson(Map<String, dynamic> json) => Weather(
    json['city'] as String,
    [
      for (final d in json['days'] as List<dynamic>? ?? [])
        Day.fromJson(d as Map<String, dynamic>),
    ],
  );
}

void main() {
  const answer = '{"city": "Doha", "days": [{"day": "Mon", "max": 38}, {"day": "Tue", "max": 39.5}]}';
  final weather = Weather.fromJson(jsonDecode(answer) as Map<String, dynamic>);
  print('${weather.city}: ${[for (final d in weather.days) d.max]}');
}
