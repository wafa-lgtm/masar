---
title: التنقل بين الشاشات
summary: ادفع شاشة وأزلها، وأعد جوابًا منها، واستخدم عناوين حقيقية.
minutes: 10
---
الشاشات مرتبة بعضها فوق بعض كأوراق اللعب. ‏**push** تضع واحدة جديدة في الأعلى، و**pop** تزيلها.

```dart
Navigator.push(
  context,
  MaterialPageRoute(builder: (context) => DetailPage(book: book)),
);

Navigator.pop(context);
```

تمرر البيانات إلى الشاشة من خلال المُنشئ كأي عنصر آخر. ويظهر زر الرجوع في الشريط العلوي تلقائيًا.

@run push.dart

## أعد جوابًا

تعطي `push` قيمة `Future` تكتمل عندما تُغلق الشاشة، ويمكن أن تحمل `pop` قيمة معها:

```dart
final color = await Navigator.push<Color>(context, …);
if (color != null) setState(() => _color = color);

// in the other screen
Navigator.pop(context, Colors.red);
```

يكون الجواب `null` إن عاد المستخدم دون اختيار.

## عناوين مع go_router

على الويب يتوقع الناس رؤية `/books/42` في شريط العنوان، وروابط تفتح الشاشة الصحيحة. وعلى الهواتف تحتاج الإشعارات والروابط المشتركة إلى الشيء نفسه. تقوم بذلك حزمة `go_router` التي يصنعها فريق Flutter:

```dart
final router = GoRouter(routes: [
  GoRoute(
    path: '/',
    builder: (context, state) => const HomePage(),
    routes: [
      GoRoute(
        path: 'books/:id',
        builder: (context, state) => BookPage(id: state.pathParameters['id']!),
      ),
    ],
  ),
]);

MaterialApp.router(routerConfig: router)

context.go('/books/42');    // go there, replacing the stack
context.push('/books/42');  // put it on top
```

ابدأ بـ `Navigator` العادي أثناء التعلم. وانتقل إلى `go_router` عندما يعمل تطبيقك على الويب أو يحتاج إلى روابط أو تتعدد شاشاته. لا توجد حزم مثبتة في هذه الصفحة، فجرّب `go_router` على حاسوبك.

## التبويبات ليست تنقلًا

ينتقل `NavigationBar` بين أماكن متساوية ولا يدفع شيئًا. احتفظ برقم `index` واعرض الصفحة المطابقة بواسطة `IndexedStack` الذي يحافظ أيضًا على موضع التمرير في كل تبويب:

```dart
body: IndexedStack(index: _tab, children: const [HomePage(), SearchPage(), MePage()]),
```

:::warn الخطأ Navigator operation requested with a context that does not include a Navigator
الـ `context` الذي استخدمته يقع فوق `MaterialApp`. انقل الزر إلى عنصر مستقل تحته.
:::

@exercise pick
