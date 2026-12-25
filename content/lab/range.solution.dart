String joinNames(List<String> names) {
  var text = '';
  for (var i = 0; i < names.length; i++) {
    text += names[i];
    if (i < names.length - 1) text += ', ';
  }
  return text;
}

void main() {
  print(joinNames(['Ali', 'Mona', 'Zaid']));
}
