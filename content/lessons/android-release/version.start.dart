String nextVersion(String version, String part) {
  return version;
}

void main() {
  for (final part in ['patch', 'minor', 'major']) {
    print('$part: ${nextVersion('1.4.2+17', part)}');
  }
}
