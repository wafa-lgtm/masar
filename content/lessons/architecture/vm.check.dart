import 'check.dart';
import 'main.dart' as user;

class Good implements user.ProfileRepository {
  @override
  Future<String> name() async => 'Omar';
}

class Broken implements user.ProfileRepository {
  @override
  Future<String> name() async => throw Exception('No network');
}

void main() => check([
  () async {
    final m = user.ProfileViewModel(Good());
    final loading = m.load();
    final state = m.state;
    await loading;
    return want(state is user.Loading, 'While waiting, state is ${state.runtimeType}');
  },
  () async {
    final m = user.ProfileViewModel(Good());
    await m.load();
    return switch (m.state) {
      user.Ready(:final name) => same(name, 'Omar'),
      final other => 'state is ${other.runtimeType}',
    };
  },
  () async {
    final m = user.ProfileViewModel(Broken());
    await m.load();
    return switch (m.state) {
      user.Failed(:final message) => same(message, 'Please try again'),
      final other => 'state is ${other.runtimeType}',
    };
  },
  () => same(
    [for (final s in [user.Loading(), user.Ready('Sara'), user.Failed('Oh no')]) user.describe(s)],
    ['Loading…', 'Hello, Sara', 'Oh no'],
  ),
]);
