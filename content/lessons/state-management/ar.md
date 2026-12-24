---
title: مشاركة الحالة
summary: متى لا تكفي setState، وكيف تقارن الحزم الشائعة.
minutes: 12
---
تناسب `setState` ما يخص عنصرًا واحدًا: لوحة مفتوحة أو نص يُكتب. لكن بعض البيانات يخص شاشات كثيرة: من سجّل الدخول، وماذا في السلة. وتمريرها عبر عشرة مُنشئات أمر متعب.

لذلك **أخرج البيانات من العناصر** إلى صنف خاص بها، ودع العناصر تستمع إليه.

## الأدوات الموجودة في Flutter نفسه

@run cart.dart

- يعطي `ChangeNotifier` الصنف الدالة `notifyListeners()`. استدعها بعد كل تغيير.
- يعيد `ListenableBuilder` بناء الجزء الخاص به كلما حدث ذلك، ولا شيء غيره.
- لا يعرف `Cart` شيئًا عن العناصر، لذا يمكنك اختباره دون شاشة.

ولقيمة واحدة يوجد `ValueNotifier<int>(0)`: غيّر `.value` فيُخبَر المستمعون.

## الوصول إليها من أي مكان

كيف تجد شاشة في عمق الشجرة السلة؟ تضعها حزمة `provider` في الشجرة ويجدها `context`:

```dart
runApp(
  ChangeNotifierProvider(create: (_) => Cart(), child: const MyApp()),
);

final count = context.watch<Cart>().count;        // rebuild on change
onPressed: () => context.read<Cart>().add(item);  // only call something
```

استخدم `watch` داخل `build` و`read` داخل دوال الأزرار. ويعني `ProviderNotFoundException` أن الـ provider ليس فوق العنصر الذي يطلبه.

## الاختيارات الشائعة

| | الفكرة | مناسب لـ |
|---|---|---|
| `setState` | الحالة داخل عنصر واحد | عنصر واحد |
| `ChangeNotifier` + `provider` | صنف يخبر المستمعين | التعلم والتطبيقات الصغيرة والمتوسطة، ويُستخدم في دليل البنية الرسمي لـ Flutter |
| `flutter_riverpod` | مزوّدات خارج الشجرة يفحصها المترجم، والتحميل والأخطاء مدمجة | تطبيقات فيها بيانات كثيرة من الشبكة |
| `flutter_bloc` | تدخل الأحداث وتخرج الحالات، صارم وسهل التتبع | الفرق الكبيرة |
| `signals` | قيم تعرف من يقرؤها | كود قليل |

العدّاد نفسه باستخدام Riverpod:

```dart
class Counter extends Notifier<int> {
  @override
  int build() => 0;
  void add() => state++;
}
final counterProvider = NotifierProvider<Counter, int>(Counter.new);

// in a ConsumerWidget
Text('${ref.watch(counterProvider)}')
```

وباستخدام الصيغة الصغيرة من Bloc وهي Cubit:

```dart
class CounterCubit extends Cubit<int> {
  CounterCubit() : super(0);
  void add() => emit(state + 1);
}

BlocBuilder<CounterCubit, int>(builder: (context, count) => Text('$count'))
```

:::tip أيها أختار؟
تعلّم `ChangeNotifier` أولًا، فالبقية مبنية حول الفكرة نفسها. ثم اختر **واحدة** لتطبيقك والتزم بها. الاختيار أقل أهمية بكثير من إبقاء البيانات خارج العناصر.
:::

@exercise cart
