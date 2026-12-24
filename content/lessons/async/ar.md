---
title: الانتظار دون تجميد
summary: ‏Future وasync وawait والتدفقات.
minutes: 11
---
قراءة ملف أو سؤال خادم يستغرقان وقتًا. ولو توقف البرنامج أثناء الانتظار لتجمدت الشاشة. لذلك يبدأ Dart العمل، **ويتابع أشياء أخرى**، ثم يعود عندما يصل الجواب.

القيمة التي ستصل لاحقًا اسمها `Future`.

@run order.dart

اقرأ المخرجات بتمعن. تتوقف `ask` عند `await` بينما تتابع `main`، ولهذا تُطبع Meanwhile قبل Got.

## ‏async وawait

```dart
Future<String> loadName() async {
  final response = await fetch('/me');
  return response.name;
}
```

- ‏`async` تسمح للدالة باستخدام `await` وتجعلها تعيد `Future`.
- ‏`await` تعني «تابع من هنا عندما تجهز القيمة». تتوقف هذه الدالة وحدها، لا التطبيق.
- بدون `await` تحصل على *الوعد* لا على القيمة. إن رأيت `Instance of 'Future<String>'` على الشاشة فهناك `await` ناقصة.

## نفّذ عدة أشياء معًا

```dart
// One after the other: 2 + 2 = 4 seconds
final user = await loadUser();
final news = await loadNews();

// Together: 2 seconds
final (user, news) = await (loadUser(), loadNews()).wait;
```

استخدم الصيغة الثانية عندما لا يحتاج أحد الاستدعاءين إلى الآخر.

## التدفقات: قيم كثيرة عبر الزمن

يعطي `Future` قيمة واحدة، ويعطي `Stream` قيمًا كثيرة: ساعة، أو موقعًا جغرافيًا، أو رسائل محادثة.

```dart
Stream<int> countdown(int from) async* {
  for (var i = from; i > 0; i--) {
    yield i;
    await Future.delayed(const Duration(seconds: 1));
  }
}

await for (final n in countdown(3)) print(n);
```

إن اشتركت بواسطة `.listen(…)` فاحتفظ بالاشتراك ونفّذ `cancel()` عند إغلاق الشاشة، وإلا استمر في الخلفية.

:::deep هل هذا خيط (thread) ثانٍ؟
لا. ينفّذ Dart كودك على خيط واحد مع طابور من الأحداث، وتضع `await` بقية الدالة في ذلك الطابور. ينجح هذا لأن انتظار الشبكة لا يكلف حسابًا. أما **العملية الحسابية الثقيلة** فتجمّد الشاشة فعلًا. انقلها إلى isolate آخر بواسطة `Isolate.run(() => work())`، وهو ما يغطيه درس الأداء.
:::

## فخ Flutter

بعد `await` قد يكون المستخدم غادر الشاشة. تحقق قبل أن تلمسها:

```dart
final data = await load();
if (!mounted) return;
setState(() => _data = data);
```

@exercise together
