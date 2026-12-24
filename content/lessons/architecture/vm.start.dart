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
    await _repository.name();
  }
}

String describe(ProfileState state) => '';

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
