---
title: The network and JSON
summary: Fetch data, turn it into objects, and show loading, errors and results.
minutes: 13
---
Most apps talk to a server through HTTP and get **JSON** back: text that looks like Dart maps and lists.

```bash
flutter pub add http
```

```dart
Future<List<Post>> fetchPosts() async {
  final uri = Uri.https('api.example.com', '/posts', {'page': '1'});
  final response = await http
      .get(uri, headers: {'Accept': 'application/json'})
      .timeout(const Duration(seconds: 10));

  if (response.statusCode != 200) {
    throw http.ClientException('Server answered ${response.statusCode}', uri);
  }
  final data = jsonDecode(response.body) as List<dynamic>;
  return [for (final item in data) Post.fromJson(item as Map<String, dynamic>)];
}
```

Four things go wrong in real life: no network (an exception), a slow network (the timeout), a wrong status code, and data that looks different from what you expect. This function answers all four.

## From JSON to a class

`jsonDecode` gives you maps of `dynamic`. Turn them into a class at the border of your app, so that everything behind it is typed:

@run model.dart

Take care with numbers: JSON may send `4` or `4.5`. `(json['rating'] as num).toDouble()` accepts both. The famous error `type 'int' is not a subtype of type 'double'` comes from here.

For big models, the package `json_serializable` writes this code for you:

```bash
dart run build_runner build
```

## Showing it

A screen that loads has **three faces**: waiting, failed, ready. `FutureBuilder` shows them:

@run builder.dart

The `Future` is created in `initState`, not in `build`. Otherwise every rebuild would send a new request.

## Sending

```dart
await http.post(
  uri,
  headers: {'Content-Type': 'application/json'},
  body: jsonEncode({'title': 'Hello'}),
);
```

:::warn Keys don’t belong in an app
Whatever is in your app can be read by whoever has it. That holds for web apps and phone apps alike. Keep secret keys on a server of your own, and let the app ask that server.
:::

:::note On the web: CORS
In a browser, a server must allow your address, or you get `XMLHttpRequest error`. This is the server’s decision. Nothing in your Dart code can change it. On Android, a release build also needs the `INTERNET` permission in `AndroidManifest.xml`.
:::

@exercise parse
