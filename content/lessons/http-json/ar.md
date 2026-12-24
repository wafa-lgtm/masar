---
title: الشبكة وJSON
summary: اجلب البيانات وحوّلها إلى كائنات، واعرض التحميل والأخطاء والنتائج.
minutes: 13
---
تتحدث معظم التطبيقات مع خادم عبر HTTP وتستلم **JSON**، وهو نص يشبه خرائط Dart وقوائمها.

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

أربعة أشياء تتعطل في الواقع: لا توجد شبكة (استثناء)، أو شبكة بطيئة (انتهاء المهلة)، أو رمز حالة خاطئ، أو بيانات تختلف عما تتوقعه. وتتعامل هذه الدالة مع الأربعة.

## من JSON إلى صنف

تعطيك `jsonDecode` خرائط من النوع `dynamic`. حوّلها إلى صنف عند حدود تطبيقك ليصبح كل ما خلفها محدد النوع:

@run model.dart

انتبه للأعداد: قد يرسل JSON القيمة `4` أو `4.5`، و`(json['rating'] as num).toDouble()` تقبل الاثنتين. من هنا يأتي الخطأ الشهير `type 'int' is not a subtype of type 'double'`.

للنماذج الكبيرة تكتب حزمة `json_serializable` هذا الكود نيابة عنك:

```bash
dart run build_runner build
```

## عرضها

للشاشة التي تحمّل بيانات **ثلاثة وجوه**: انتظار، وفشل، وجاهزة. يعرضها `FutureBuilder`:

@run builder.dart

يُنشأ الـ `Future` في `initState` لا في `build`، وإلا أرسلت كل إعادة بناء طلبًا جديدًا.

## الإرسال

```dart
await http.post(
  uri,
  headers: {'Content-Type': 'application/json'},
  body: jsonEncode({'title': 'Hello'}),
);
```

:::warn لا مكان للمفاتيح السرية في التطبيق
كل ما في تطبيقك يستطيع قراءته من يملكه، سواء كان تطبيق ويب أو هاتف. احفظ المفاتيح السرية على خادم خاص بك، ودع التطبيق يسأل ذلك الخادم.
:::

:::note على الويب: CORS
في المتصفح يجب أن يسمح الخادم لعنوانك، وإلا حصلت على `XMLHttpRequest error`. هذا قرار الخادم ولا يغيّره شيء في كود Dart. وعلى Android تحتاج نسخة الإصدار أيضًا إلى إذن `INTERNET` في `AndroidManifest.xml`.
:::

@exercise parse
