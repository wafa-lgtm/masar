String nextVersion(String version, String part) {
  final [major, minor, patch, build] =
      version.split(RegExp(r'[.+]')).map(int.parse).toList();
  final name = switch (part) {
    'major' => '${major + 1}.0.0',
    'minor' => '$major.${minor + 1}.0',
    _ => '$major.$minor.${patch + 1}',
  };
  return '$name+${build + 1}';
}

void main() {
  for (final part in ['patch', 'minor', 'major']) {
    print('$part: ${nextVersion('1.4.2+17', part)}');
  }
}
