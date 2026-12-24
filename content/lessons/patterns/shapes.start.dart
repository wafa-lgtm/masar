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

String message(Parcel p) {
  return '';
}

void main() {
  print(message(OnTheWay(3)));
}
