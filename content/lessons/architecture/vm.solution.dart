sealed class ProfileState {}

class Loading extends ProfileState {}

class Ready extends ProfileState {
  Ready(this.name);
  final String name;
}

class Failed extends ProfileState {
  Failed(this.message);
  final String message;
}

abstract interface class ProfileRepository {
  Future<String> name();
}

class ProfileViewModel {
  ProfileViewModel(this._repository);

  final ProfileRepository _repository;
  ProfileState state = Failed('Not started');

  Future<void> load() async {
    state = Loading();
    try {
      state = Ready(await _repository.name());
    } catch (_) {
      state = Failed('Please try again');
    }
  }
}

String describe(ProfileState state) => switch (state) {
  Loading() => 'Loading…',
  Ready(:final name) => 'Hello, $name',
  Failed(:final message) => message,
};

class DemoRepository implements ProfileRepository {
  @override
  Future<String> name() async => 'Lina';
}

Future<void> main() async {
  final model = ProfileViewModel(DemoRepository());
  final loading = model.load();
  print(describe(model.state));
  await loading;
  print(describe(model.state));
}
