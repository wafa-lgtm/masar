sealed class Parcel {}

class Packing extends Parcel {}

class OnTheWay extends Parcel {
  final int stops;
  OnTheWay(this.stops);
}

class Delivered extends Parcel {
  final String to;
  Delivered(this.to);
}

String message(Parcel p) => switch (p) {
  Packing() => 'Being packed',
  OnTheWay(stops: 1) => 'You are next',
  OnTheWay(:final stops) => '$stops stops away',
  Delivered(:final to) => 'Given to $to',
};

void main() {
  print(message(OnTheWay(3)));
}
