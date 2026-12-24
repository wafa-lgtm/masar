import 'dart:convert';

class Day {
  const Day(this.name, this.max);
  final String name;
  final double max;

  factory Day.fromJson(Map<String, dynamic> json) => const Day('', 0);
}

class Weather {
  const Weather(this.city, this.days);
  final String city;
  final List<Day> days;

  factory Weather.fromJson(Map<String, dynamic> json) => const Weather('', [Day('', 0)]);
}

void main() {
  const answer = '{"city": "Doha", "days": [{"day": "Mon", "max": 38}, {"day": "Tue", "max": 39.5}]}';
  final weather = Weather.fromJson(jsonDecode(answer) as Map<String, dynamic>);
  print('${weather.city}: ${[for (final d in weather.days) d.max]}');
}
