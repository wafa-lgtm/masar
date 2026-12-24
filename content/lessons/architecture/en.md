---
title: Structure of a real app
summary: Three layers, one direction, and folders you can find your way in.
minutes: 10
---
With 300 lines, one file is fine. With 3,000, you need an order. Flutter’s official architecture guide suggests this one:

| Layer | Contains | Knows about |
|---|---|---|
| **View** | Widgets of one screen | its view model |
| **View model** | The state of that screen, and what its buttons do | repositories |
| **Repository** | The truth about one kind of data | services |
| **Service** | One thin class per outside source: an API, a database | nothing of yours |

**Data flows up to the screen, commands flow down to the source.** A view never calls a service. A repository never imports a widget.

@run layers.dart

Follow one press of the button: view → view model → repository → service, and back up through `notifyListeners`.

## Handing things in

`TasksViewModel(this._repository)` receives its repository. It does not create it. This is called **dependency injection**, and it is only a constructor parameter. The gain: a test hands in a fake one.

All parts are put together in one place, normally in `main`:

```dart
void main() {
  final service = TaskService(http.Client());
  final repository = TaskRepository(service);
  runApp(MyApp(repository: repository));
}
```

## Folders

Sort by feature, so that what changes together lies together:

```text
lib/
  main.dart
  data/
    task_repository.dart
    task_service.dart
  domain/
    task.dart
  ui/
    core/          theme and shared widgets
    tasks/
      tasks_screen.dart
      tasks_view_model.dart
    settings/
test/
```

## States without contradictions

Three fields `isLoading`, `error`, `data` allow nonsense, such as loading and failed at once. A sealed class allows exactly the cases that exist, and `switch` makes sure that you draw each one:

```dart
sealed class LoadState<T> {}
class Loading<T> extends LoadState<T> {}
class Failed<T> extends LoadState<T> { Failed(this.message); final String message; }
class Ready<T> extends LoadState<T> { Ready(this.value); final T value; }
```

:::tip Grow into it
Don’t start with four layers for a to-do list. Start with a view and a view model. Add a repository when you save data, and a service when a second source appears.
:::

@exercise vm
