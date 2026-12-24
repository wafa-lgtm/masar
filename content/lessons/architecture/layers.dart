import 'package:material_ui/material_ui.dart';

// Service: talks to the outside world.
class TaskService {
  Future<List<String>> fetch() async {
    print('4 service: asking the server');
    await Future.delayed(const Duration(milliseconds: 600));
    return ['Buy bread', 'Call Hana'];
  }
}

// Repository: the truth about tasks. Remembers what it has.
class TaskRepository {
  TaskRepository(this._service);
  final TaskService _service;
  List<String>? _cache;

  Future<List<String>> tasks() async {
    print('3 repository: ${_cache == null ? 'nothing stored yet' : 'from memory'}');
    return _cache ??= await _service.fetch();
  }
}

// View model: the state of one screen.
class TasksViewModel extends ChangeNotifier {
  TasksViewModel(this._repository);
  final TaskRepository _repository;
  List<String> tasks = [];
  bool loading = false;

  Future<void> load() async {
    print('2 view model: load');
    loading = true;
    notifyListeners();
    tasks = await _repository.tasks();
    loading = false;
    notifyListeners();
  }
}

// View: draws, and passes on what people do.
class TasksScreen extends StatelessWidget {
  const TasksScreen({super.key, required this.viewModel});
  final TasksViewModel viewModel;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Tasks')),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          print('1 view: button pressed');
          viewModel.load();
        },
        child: const Icon(Icons.download),
      ),
      body: ListenableBuilder(
        listenable: viewModel,
        builder: (context, child) => viewModel.loading
            ? const Center(child: CircularProgressIndicator())
            : ListView(
                children: [for (final t in viewModel.tasks) ListTile(title: Text(t))],
              ),
      ),
    );
  }
}

void main() {
  final repository = TaskRepository(TaskService());
  runApp(MaterialApp(home: TasksScreen(viewModel: TasksViewModel(repository))));
}
