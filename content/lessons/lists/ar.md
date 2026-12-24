---
title: القوائم والشبكات
summary: اعرض عشرة عناصر أو عشرة آلاف، وأبقِ حالة كل صف في مكانها.
minutes: 9
---
للقائمة التي لا تعرف طولها استخدم `ListView.builder`. فهي تبني الصفوف الظاهرة على الشاشة فقط، فلا تكلف عشرة آلاف عنصر أكثر من عشرة.

@run contacts.dart

- ‏`itemCount` تحدد عدد العناصر. إن نسيتها فلن تنتهي القائمة حتى تصطدم بـ `RangeError`.
- ‏`itemBuilder` تستلم الموضع وتعيد ذلك الصف.
- في `ListView.separated` دالة إضافية للخط الفاصل.
- ‏`ListView(children: […])` مناسبة لقائمة قصيرة ثابتة مثل صفحة الإعدادات.

تعمل الشبكة بالطريقة نفسها. هنا عرض كل بلاطة 180 على الأكثر، فيتبع عدد الأعمدة عرض الشاشة:

```dart
GridView.builder(
  gridDelegate: const SliverGridDelegateWithMaxCrossAxisExtent(
    maxCrossAxisExtent: 180,
    crossAxisSpacing: 12,
    mainAxisSpacing: 12,
  ),
  itemCount: photos.length,
  itemBuilder: (context, i) => PhotoTile(photos[i]),
)
```

## لا تنسَ القائمة الفارغة

```dart
body: items.isEmpty
    ? const Center(child: Text('No notes yet. Press + to write one.'))
    : ListView.builder(…)
```

تبدو الشاشة البيضاء معطلة. قل ما الناقص وما الذي يمكن فعله.

## السحب للحذف والسحب للتحديث

```dart
Dismissible(
  key: ValueKey(note.id),
  onDismissed: (_) => setState(() => notes.remove(note)),
  child: ListTile(title: Text(note.text)),
)

RefreshIndicator(onRefresh: _load, child: ListView.builder(…))
```

## المفاتيح

عندما يتغير ترتيب القائمة يطابق Flutter الصفوف القديمة بالجديدة **حسب الموضع**. فإن كانت الصفوف تحتفظ بحالة، مثل مربع محدد أو نص مكتوب، فقد تنتقل الحالة إلى صف آخر. يحدد المفتاح (key) هوية كل صف:

```dart
TaskRow(key: ValueKey(task.id), task: task)
```

استخدم شيئًا يخص العنصر نفسه مثل معرّفه. أما الموضع في القائمة أو رقم عشوائي فلا يفيد.

@exercise tasks
