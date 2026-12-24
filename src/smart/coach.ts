// Explains compiler and runtime errors in plain words, in the reader's language.
type Bi = { en: string; ar: string };
export interface Advice {
  id: string; codes?: string[]; re?: RegExp; title: Bi; what: Bi; fix: Bi; lesson: string;
  bad?: string; good?: string;
}

export const ADVICE: Advice[] = [
  {
    id: 'wrong-type', codes: ['invalid_assignment', 'argument_type_not_assignable', 'return_of_invalid_type', 'list_element_type_not_assignable', 'return_of_invalid_type_from_closure'],
    re: /can't be assigned to (a variable of type|the parameter type)|can't be returned from/, lesson: 'variables',
    title: { en: 'The value has the wrong type', ar: 'نوع القيمة غير صحيح' },
    what: { en: 'A place that accepts one type received a value of another type.', ar: 'موضع يقبل نوعًا معيّنًا استلم قيمة من نوع آخر.' },
    fix: { en: 'Read both type names in the message. Convert the value (`int.parse`, `.toString()`, `.toDouble()`) or change the declared type.', ar: 'اقرأ اسمَي النوعين في الرسالة. حوّل القيمة (`int.parse` أو `.toString()` أو `.toDouble()`) أو غيّر النوع المعلن.' },
    bad: "int age = '21';", good: "int age = int.parse('21');",
  },
  {
    id: 'nullable-use', codes: ['unchecked_use_of_nullable_value'], re: /because it is potentially null|receiver can be 'null'/, lesson: 'null-safety',
    title: { en: 'This value might be null', ar: 'قد تكون هذه القيمة null' },
    what: { en: 'The type ends with `?`, so Dart will not let you use it before you handle the empty case.', ar: 'ينتهي النوع بعلامة `?`، لذلك لا يسمح Dart باستخدامه قبل معالجة حالة عدم وجود قيمة.' },
    fix: { en: 'Check it with `if (x != null)`, use `x?.member`, or give a fallback with `x ?? other`. Use `x!` only when null is truly impossible.', ar: 'تحقّق بـ `if (x != null)`، أو استخدم `x?.member`، أو أعطِ بديلًا بـ `x ?? other`. لا تستخدم `x!` إلا إذا كان null مستحيلًا فعلًا.' },
    bad: 'String? name;\nprint(name.length);', good: "print(name?.length ?? 0);",
  },
  {
    id: 'unassigned', codes: ['not_assigned_potentially_non_nullable_local_variable', 'not_initialized_non_nullable_variable', 'not_initialized_non_nullable_instance_field', 'final_not_initialized', 'final_not_initialized_constructor'],
    re: /must be assigned before it can be used|must be initialized|is not initialized/, lesson: 'null-safety',
    title: { en: 'The variable has no value yet', ar: 'المتغيّر ليس له قيمة بعد' },
    what: { en: 'A non-nullable variable must hold a value before anyone reads it.', ar: 'المتغيّر الذي لا يقبل null يجب أن يحمل قيمة قبل أن يقرأه أي كود.' },
    fix: { en: 'Give it a value where you declare it, assign it on every path, or require it in the constructor. For a value set later, use `late`.', ar: 'أعطه قيمة عند التعريف، أو أسندها في كل المسارات، أو اطلبها في المُنشئ. إن كانت القيمة ستأتي لاحقًا فاستخدم `late`.' },
  },
  {
    id: 'unknown-name', codes: ['undefined_identifier', 'undefined_function', 'undefined_class', 'non_type_as_type_argument', 'creation_with_non_type', 'undefined_enum_constant'],
    re: /Undefined name|isn't defined for the type '\w*Main|(Getter|Setter|Method|Type) not found|'[\w<>?]+' isn't a type/, lesson: 'variables',
    title: { en: 'Dart does not know this name', ar: 'لا يعرف Dart هذا الاسم' },
    what: { en: 'The name is misspelled, lives in another scope, or comes from a library that is not imported.', ar: 'الاسم مكتوب خطأً، أو معرّف في نطاق آخر، أو يأتي من مكتبة لم تُستورَد.' },
    fix: { en: 'Check capital letters first: `print`, not `Print`. Then check that the variable is declared above, in the same block or an outer one, and that the import is there.', ar: 'ابدأ بالأحرف الكبيرة والصغيرة: `print` وليس `Print`. ثم تأكد أن المتغيّر معرّف قبل السطر في الكتلة نفسها أو في كتلة أعلى، وأن الاستيراد موجود.' },
  },
  {
    id: 'unknown-member', codes: ['undefined_method', 'undefined_getter', 'undefined_setter', 'undefined_operator', 'undefined_extension_getter'],
    re: /The (getter|method|setter|operator) '.*' isn't defined for/, lesson: 'classes',
    title: { en: 'This type has no such member', ar: 'هذا النوع لا يملك هذا العضو' },
    what: { en: 'You called a method or read a field that the type does not have.', ar: 'استدعيت دالة أو قرأت حقلًا غير موجود في هذا النوع.' },
    fix: { en: 'Type a dot after the value and read the suggestions: they list everything it can do. Often the value is not the type you expect.', ar: 'اكتب نقطة بعد القيمة واقرأ الاقتراحات: فهي تعرض كل ما يمكنها فعله. وغالبًا ما تكون القيمة من نوع غير الذي تتوقعه.' },
  },
  {
    id: 'named-argument', codes: ['undefined_named_parameter'], re: /No named parameter with the name/, lesson: 'functions',
    title: { en: 'No parameter has this name', ar: 'لا يوجد وسيط بهذا الاسم' },
    what: { en: 'The function or widget does not take the named argument you passed.', ar: 'الدالة أو الـ widget لا تقبل الوسيط المسمّى الذي مرّرته.' },
    fix: { en: 'Check the spelling, and check which widget the argument belongs to. A closing bracket in the wrong place often moves an argument to the wrong widget.', ar: 'تحقق من التهجئة، ومن الـ widget الذي ينتمي إليه الوسيط. قوس إغلاق في غير مكانه كثيرًا ما ينقل الوسيط إلى widget آخر.' },
  },
  {
    id: 'missing-argument', codes: ['missing_required_argument', 'not_enough_positional_arguments', 'not_enough_positional_arguments_name_plural', 'not_enough_positional_arguments_name_singular', 'not_enough_positional_arguments_plural', 'not_enough_positional_arguments_singular'],
    re: /Required named parameter|Too few positional arguments/, lesson: 'functions',
    title: { en: 'A required argument is missing', ar: 'ينقص وسيط مطلوب' },
    what: { en: 'The function cannot run without every required value.', ar: 'لا يمكن تشغيل الدالة من دون كل القيم المطلوبة.' },
    fix: { en: 'Pass the argument that the message names.', ar: 'مرّر الوسيط الذي تذكره الرسالة.' },
  },
  {
    id: 'extra-argument', codes: ['extra_positional_arguments', 'extra_positional_arguments_could_be_named'], re: /Too many positional arguments/, lesson: 'functions',
    title: { en: 'Too many arguments', ar: 'عدد الوسائط أكثر من اللازم' },
    what: { en: 'You passed more unnamed values than the function takes.', ar: 'مرّرت قيمًا بلا أسماء أكثر مما تقبله الدالة.' },
    fix: { en: 'Remove the extra value, or pass it by name: `Text(\'Hi\', style: myStyle)`.', ar: 'احذف القيمة الزائدة أو مرّرها باسمها: `Text(\'Hi\', style: myStyle)`.' },
  },
  {
    id: 'syntax', codes: ['expected_token', 'missing_identifier', 'expected_executable', 'unexpected_token', 'missing_function_body', 'expected_identifier_but_got_keyword'],
    re: /Expected ('.'|an identifier|a declaration)|Unexpected token|Can't find '.*' to match|Expected .* after this/, lesson: 'reading-errors',
    title: { en: 'Something is missing or extra here', ar: 'يوجد رمز ناقص أو زائد هنا' },
    what: { en: 'Dart could not read the code as written: usually a missing `;`, `)`, `}` or `,`.', ar: 'لم يستطع Dart قراءة الكود كما هو: غالبًا ينقص `;` أو `)` أو `}` أو `,`.' },
    fix: { en: 'Look at the end of the line **before** the marked one too. Fix the first error only, then check again: one missing sign can cause many errors.', ar: 'انظر أيضًا إلى نهاية السطر **السابق** للسطر المحدد. أصلح أول خطأ فقط ثم أعد الفحص: رمز واحد ناقص قد يسبب أخطاء كثيرة.' },
  },
  {
    id: 'string-open', codes: ['unterminated_string_literal'], re: /String starting with .* must end with/, lesson: 'variables',
    title: { en: 'The text is not closed', ar: 'النص غير مغلق' },
    what: { en: 'A string opened with a quote and never closed on that line.', ar: 'بدأ النص بعلامة اقتباس ولم يُغلق في السطر نفسه.' },
    fix: { en: 'Add the closing quote. If the text holds an apostrophe, use double quotes: `"It\'s fine"`.', ar: 'أضف علامة الإغلاق. وإن كان النص يحتوي فاصلة عليا فاستخدم علامتي اقتباس مزدوجتين: `"It\'s fine"`.' },
  },
  {
    id: 'no-return', codes: ['body_might_complete_normally', 'body_might_complete_normally_nullable'], re: /A non-null value must be returned/, lesson: 'functions',
    title: { en: 'The function can end without returning', ar: 'قد تنتهي الدالة دون إرجاع قيمة' },
    what: { en: 'You promised a value, but at least one path reaches the end with no `return`.', ar: 'وعدت بإرجاع قيمة، لكن مسارًا واحدًا على الأقل يصل إلى النهاية دون `return`.' },
    fix: { en: 'Add a `return` after the last `if`, or cover every case.', ar: 'أضف `return` بعد آخر `if`، أو غطِّ جميع الحالات.' },
  },
  {
    id: 'final-change', codes: ['assignment_to_final', 'assignment_to_final_local', 'assignment_to_const', 'assignment_to_final_no_setter'], re: /Can't assign to the (final|const) variable|setter '.*' isn't defined/, lesson: 'variables',
    title: { en: 'You cannot change this value', ar: 'لا يمكنك تغيير هذه القيمة' },
    what: { en: '`final` and `const` names are set once.', ar: 'الأسماء المعرّفة بـ `final` أو `const` تُسند مرة واحدة فقط.' },
    fix: { en: 'Use `var` or a type name if the value must change. In a StatelessWidget, move the changing value into a State class.', ar: 'استخدم `var` أو اسم النوع إذا كان يجب أن تتغير القيمة. وفي StatelessWidget انقل القيمة المتغيرة إلى صنف State.' },
  },
  {
    id: 'const-misuse', codes: ['const_with_non_const', 'invalid_constant', 'non_constant_list_element', 'const_eval_method_invocation', 'const_initialized_with_non_constant_value', 'non_constant_default_value', 'const_with_non_constant_argument'],
    re: /Not a constant expression|Constant evaluation error|Cannot invoke a non-'const' constructor/, lesson: 'widgets',
    title: { en: '`const` holds something that is not constant', ar: '`const` يحتوي على شيء غير ثابت' },
    what: { en: 'A `const` value is built when the app compiles, so it cannot use variables or run functions.', ar: 'قيمة `const` تُبنى وقت الترجمة، فلا يمكنها استخدام متغيرات أو تنفيذ دوال.' },
    fix: { en: 'Remove the `const` in front of the outer widget. You can keep it on the inner parts that never change.', ar: 'احذف `const` من أمام الـ widget الخارجي. ويمكنك إبقاؤها على الأجزاء الداخلية التي لا تتغير.' },
  },
  {
    id: 'abstract-missing', codes: ['non_abstract_class_inherits_abstract_member', 'non_abstract_class_inherits_abstract_member_one', 'non_abstract_class_inherits_abstract_member_two'], re: /is missing implementations for these members/, lesson: 'class-tools',
    title: { en: 'The class breaks a promise', ar: 'الصنف لم يلتزم بما وعد به' },
    what: { en: 'You extend or implement a type but left out a method it requires. For a widget, that is usually `build`.', ar: 'ورثت أو طبّقت نوعًا لكنك تركت دالة يطلبها. في الـ widget تكون غالبًا `build`.' },
    fix: { en: 'Write the missing method with `@override`.', ar: 'اكتب الدالة الناقصة مع `@override`.' },
  },
  {
    id: 'switch-gap', codes: ['non_exhaustive_switch_statement', 'non_exhaustive_switch_expression'], re: /is not exhaustively matched/, lesson: 'patterns',
    title: { en: 'The switch misses a case', ar: 'الـ switch ينقصه حالة' },
    what: { en: 'A value could arrive that no case handles.', ar: 'قد تصل قيمة لا تعالجها أي حالة.' },
    fix: { en: 'Add the case that the message names, or a `_` case for everything else.', ar: 'أضف الحالة التي تذكرها الرسالة، أو حالة `_` لكل ما تبقى.' },
  },
  {
    id: 'bad-import', codes: ['uri_does_not_exist', 'depend_on_referenced_packages'], re: /Couldn't resolve the package|Error when reading/, lesson: 'packages',
    title: { en: 'The import points to nothing', ar: 'الاستيراد لا يشير إلى شيء' },
    what: { en: 'Dart cannot find that file or package.', ar: 'لا يجد Dart هذا الملف أو هذه الحزمة.' },
    fix: { en: 'In a project, run `flutter pub add name`. On this site only the Dart libraries, Flutter, `material_ui` and `cupertino_ui` are available.', ar: 'في مشروعك نفّذ `flutter pub add name`. وفي هذا الموقع تتوفر مكتبات Dart وFlutter و`material_ui` و`cupertino_ui` فقط.' },
  },
  {
    id: 'await-place', codes: ['await_in_wrong_context', 'illegal_async_return_type'], re: /'await' can only be used in 'async'|Functions marked 'async' must have a return type/, lesson: 'async',
    title: { en: '`await` needs an `async` function', ar: '`await` تحتاج إلى دالة `async`' },
    what: { en: 'Only a function marked `async` can wait, and it always returns a `Future`.', ar: 'الدالة المعلَّمة بـ `async` وحدها تستطيع الانتظار، وهي تُرجع دائمًا `Future`.' },
    fix: { en: 'Write `Future<void> load() async { … }`.', ar: 'اكتب `Future<void> load() async { … }`.' },
  },
  {
    id: 'duplicate', codes: ['duplicate_definition', 'referenced_before_declaration'], re: /is already declared in this scope/, lesson: 'variables',
    title: { en: 'The name is used twice', ar: 'الاسم مستخدم مرتين' },
    what: { en: 'Two things in the same block have the same name, or you used it above its declaration.', ar: 'شيئان في الكتلة نفسها لهما الاسم نفسه، أو استخدمت الاسم قبل تعريفه.' },
    fix: { en: 'Rename one. To change a value, write `x = 2`, not `var x = 2`.', ar: 'غيّر أحد الاسمين. ولتغيير القيمة اكتب `x = 2` وليس `var x = 2`.' },
  },
  {
    id: 'void-use', codes: ['use_of_void_result'], re: /This expression has type 'void'/, lesson: 'functions',
    title: { en: 'This function gives nothing back', ar: 'هذه الدالة لا تُرجع شيئًا' },
    what: { en: 'You used the result of a `void` function as if it were a value.', ar: 'استخدمت نتيجة دالة `void` كأنها قيمة.' },
    fix: { en: 'Call it on its own line. For a callback, pass the function itself: `onPressed: save`, not `onPressed: save()`.', ar: 'استدعها في سطر مستقل. وفي دوال الاستجابة مرّر الدالة نفسها: `onPressed: save` وليس `onPressed: save()`.' },
  },
  {
    id: 'unused', codes: ['unused_local_variable', 'unused_import', 'unused_element', 'dead_code', 'unused_field'], lesson: 'reading-errors',
    title: { en: 'Nothing uses this', ar: 'لا شيء يستخدم هذا' },
    what: { en: 'This is a warning, not an error: the program runs, but this part has no effect.', ar: 'هذا تحذير وليس خطأ: البرنامج يعمل، لكن هذا الجزء بلا أثر.' },
    fix: { en: 'Delete it, or use it. It can also reveal a typo in a similar name.', ar: 'احذفه أو استخدمه. وقد يكشف عن خطأ كتابة في اسم مشابه.' },
  },
  // ---- while the program runs ----
  {
    id: 'overflow', re: /RenderFlex overflowed|A RenderFlex .* overflowed/, lesson: 'layout-errors',
    title: { en: 'The children do not fit (yellow and black stripes)', ar: 'العناصر لا تتسع (خطوط صفراء وسوداء)' },
    what: { en: 'A Row or Column gave its children more space than it has.', ar: 'أعطى Row أو Column أبناءه مساحة أكبر مما يملك.' },
    fix: { en: 'Wrap the child that may shrink in `Expanded` or `Flexible`, or let the content scroll with `SingleChildScrollView` or `ListView`.', ar: 'ضع العنصر القابل للتقلّص داخل `Expanded` أو `Flexible`، أو اجعل المحتوى قابلًا للتمرير بـ `SingleChildScrollView` أو `ListView`.' },
  },
  {
    id: 'unbounded', re: /was given unbounded (height|width)|(incoming|have) .*unbounded|RenderBox was not laid out|BoxConstraints forces an infinite/, lesson: 'layout-errors',
    title: { en: 'A widget got endless space', ar: 'حصل widget على مساحة لا نهائية' },
    what: { en: 'A scrolling list inside a Column, or an `Expanded` inside a scroll view, has no limit to measure against.', ar: 'قائمة قابلة للتمرير داخل Column، أو `Expanded` داخل عنصر تمرير، لا تجد حدًا تقيس عليه.' },
    fix: { en: 'Wrap the list in `Expanded`, or give it a height with `SizedBox`.', ar: 'ضع القائمة داخل `Expanded`، أو أعطها ارتفاعًا بـ `SizedBox`.' },
  },
  {
    id: 'parent-data', re: /Incorrect use of ParentDataWidget/, lesson: 'layout',
    title: { en: '`Expanded` has the wrong parent', ar: '`Expanded` له أب غير مناسب' },
    what: { en: '`Expanded` and `Flexible` work only directly inside a Row, Column or Flex; `Positioned` only inside a Stack.', ar: '`Expanded` و`Flexible` يعملان مباشرةً داخل Row أو Column أو Flex فقط، و`Positioned` داخل Stack فقط.' },
    fix: { en: 'Move it so that the Row, Column or Stack is its direct parent.', ar: 'انقله ليصبح Row أو Column أو Stack أباه المباشر.' },
  },
  {
    id: 'setstate-dispose', re: /setState\(\) called after dispose/, lesson: 'async',
    title: { en: 'The screen was already gone', ar: 'كانت الشاشة قد أُغلقت' },
    what: { en: 'Slow work finished after the user left, then tried to update a widget that no longer exists.', ar: 'انتهى عمل بطيء بعد مغادرة المستخدم، ثم حاول تحديث widget لم يعد موجودًا.' },
    fix: { en: 'After each `await`, write `if (!mounted) return;`. Cancel timers and streams in `dispose()`.', ar: 'بعد كل `await` اكتب `if (!mounted) return;`. وألغِ المؤقتات والـ streams في `dispose()`.' },
  },
  {
    id: 'setstate-build', re: /setState\(\) or markNeedsBuild\(\) called during build/, lesson: 'state',
    title: { en: 'State changed while drawing', ar: 'تغيّرت الحالة أثناء الرسم' },
    what: { en: '`build` must only describe the screen. Something in it changed state, which asks for another build.', ar: 'يجب أن تصف `build` الشاشة فقط. شيء داخلها غيّر الحالة فطلب بناءً جديدًا.' },
    fix: { en: 'Pass a function instead of calling it: `onPressed: add`, not `onPressed: add()`. Start work in `initState` or in a callback.', ar: 'مرّر الدالة ولا تستدعها: `onPressed: add` وليس `onPressed: add()`. وابدأ العمل في `initState` أو في دالة استجابة.' },
  },
  {
    id: 'no-material', re: /No Material widget found|No (MediaQuery|Directionality|Overlay|Scaffold|ScaffoldMessenger|MaterialLocalizations) (widget|ancestor)/, lesson: 'material',
    title: { en: 'A parent widget is missing', ar: 'ينقص widget أب' },
    what: { en: 'Some widgets need a `MaterialApp` or `Scaffold` above them.', ar: 'بعض الـ widgets تحتاج إلى `MaterialApp` أو `Scaffold` فوقها.' },
    fix: { en: 'Put a `MaterialApp` at the root and a `Scaffold` on each screen. In an older project, also check for a mix of `package:flutter/material.dart` and `package:material_ui`: they do not see each other.', ar: 'ضع `MaterialApp` في الجذر و`Scaffold` في كل شاشة. وفي المشاريع القديمة تحقق من خلط `package:flutter/material.dart` مع `package:material_ui` لأن كلًّا منهما لا يرى الآخر.' },
  },
  {
    id: 'navigator-context', re: /Navigator operation requested with a context that does not include a Navigator/, lesson: 'navigation',
    title: { en: 'This context is above the Navigator', ar: 'هذا الـ context فوق الـ Navigator' },
    what: { en: 'You used the context of the widget that creates `MaterialApp`, so there is no Navigator above it.', ar: 'استخدمت context الخاص بالـ widget الذي ينشئ `MaterialApp`، ولا يوجد Navigator فوقه.' },
    fix: { en: 'Move the screen into its own widget and use the context of its `build`.', ar: 'انقل الشاشة إلى widget مستقل واستخدم context من دالة `build` الخاصة به.' },
  },
  {
    id: 'null-bang', re: /Null check operator used on a null value|Unexpected null value/, lesson: 'null-safety',
    title: { en: 'A `!` met a null', ar: 'علامة `!` واجهت null' },
    what: { en: 'You wrote `x!` to promise a value, and it was null.', ar: 'كتبت `x!` لتؤكد وجود قيمة، لكنها كانت null.' },
    fix: { en: 'Replace `!` with a check or a `??` fallback, then find out why the value was missing.', ar: 'استبدل `!` بتحقق أو بقيمة بديلة `??`، ثم ابحث عن سبب غياب القيمة.' },
  },
  {
    id: 'range', re: /RangeError|Index out of range|Not in inclusive range/, lesson: 'collections',
    title: { en: 'There is no item at that position', ar: 'لا يوجد عنصر في هذا الموضع' },
    what: { en: 'A list of 3 items has positions 0, 1 and 2. You asked for another one.', ar: 'القائمة ذات العناصر الثلاثة مواضعها 0 و1 و2. وأنت طلبت موضعًا آخر.' },
    fix: { en: 'Loop with `i < list.length`, not `<=`, or use `for (final x in list)`. Check `isEmpty` before `first` or `[0]`.', ar: 'كرّر بشرط `i < list.length` وليس `<=`، أو استخدم `for (final x in list)`. وتحقق من `isEmpty` قبل `first` أو `[0]`.' },
  },
  {
    id: 'cast', re: /is not a subtype of type/, lesson: 'http-json',
    title: { en: 'The value turned out to be another type', ar: 'تبيّن أن القيمة من نوع آخر' },
    what: { en: 'At run time a value did not match the type you declared. This is common with JSON.', ar: 'أثناء التشغيل لم تطابق القيمة النوع الذي أعلنته. وهذا شائع مع JSON.' },
    fix: { en: 'Print the value and its `runtimeType`. For JSON numbers, use `(json[\'price\'] as num).toDouble()`.', ar: 'اطبع القيمة و`runtimeType` الخاص بها. ولأرقام JSON استخدم `(json[\'price\'] as num).toDouble()`.' },
  },
  {
    id: 'late', re: /LateInitializationError/, lesson: 'null-safety',
    title: { en: 'A `late` variable was read too early', ar: 'قُرئ متغيّر `late` قبل أوانه' },
    what: { en: 'You promised to set it before use, and that had not happened yet.', ar: 'وعدت بإسناد القيمة قبل الاستخدام، ولم يحدث ذلك بعد.' },
    fix: { en: 'Set it in the constructor or `initState`, or make it nullable and check it.', ar: 'أسند القيمة في المُنشئ أو `initState`، أو اجعله يقبل null وتحقق منه.' },
  },
  {
    id: 'format', re: /FormatException/, lesson: 'exceptions',
    title: { en: 'The text is not in the expected form', ar: 'النص ليس بالصيغة المتوقعة' },
    what: { en: '`int.parse` or `jsonDecode` received text it cannot read.', ar: 'استلمت `int.parse` أو `jsonDecode` نصًا لا تستطيع قراءته.' },
    fix: { en: 'For user input use `int.tryParse(text)`: it gives null instead of failing.', ar: 'لمدخلات المستخدم استخدم `int.tryParse(text)` فهي تُرجع null بدل أن تفشل.' },
  },
  {
    id: 'recursion', re: /Stack Overflow|Maximum call stack|too much recursion/, lesson: 'functions',
    title: { en: 'A function calls itself forever', ar: 'دالة تستدعي نفسها بلا نهاية' },
    what: { en: 'Each call waits for the next one, until memory for calls runs out.', ar: 'كل استدعاء ينتظر التالي حتى تنفد ذاكرة الاستدعاءات.' },
    fix: { en: 'Add a case that returns without calling again, and make each call move toward it. A widget whose `build` returns itself does the same.', ar: 'أضف حالة تُرجع دون استدعاء جديد، واجعل كل استدعاء يقترب منها. ويحدث الأمر نفسه مع widget تُرجع `build` الخاصة به نفسه.' },
  },
  {
    id: 'endless', re: /EndlessLoopError|TraceLimit/, lesson: 'control-flow',
    title: { en: 'The loop never ends', ar: 'الحلقة لا تنتهي' },
    what: { en: 'The loop condition stays true, so the program was stopped for you.', ar: 'بقي شرط الحلقة صحيحًا، لذلك أُوقف البرنامج نيابة عنك.' },
    fix: { en: 'Change the variable that the condition tests inside the loop, or add a `break`.', ar: 'غيّر داخل الحلقة المتغيّر الذي يختبره الشرط، أو أضف `break`.' },
  },
  {
    id: 'no-element', re: /Bad state: (No element|Too many elements)/, lesson: 'collections',
    title: { en: 'The collection had no matching item', ar: 'لا يوجد عنصر مطابق في المجموعة' },
    what: { en: '`first`, `last`, `single` and `firstWhere` fail when nothing matches.', ar: '`first` و`last` و`single` و`firstWhere` تفشل عندما لا يوجد تطابق.' },
    fix: { en: 'Check `isEmpty`, or use `firstOrNull` and handle null.', ar: 'تحقق من `isEmpty`، أو استخدم `firstOrNull` وعالج null.' },
  },
  {
    id: 'concurrent', re: /Concurrent modification/, lesson: 'collections',
    title: { en: 'The list changed while you looped over it', ar: 'تغيّرت القائمة أثناء المرور عليها' },
    what: { en: 'You added or removed items inside a `for` over the same list.', ar: 'أضفت أو حذفت عناصر داخل `for` تمر على القائمة نفسها.' },
    fix: { en: 'Use `list.removeWhere(...)`, or loop over a copy: `[...list]`.', ar: 'استخدم `list.removeWhere(...)`، أو مرّ على نسخة: `[...list]`.' },
  },
  {
    id: 'unmodifiable', re: /Unsupported operation: (Cannot|.*unmodifiable|.*fixed-length)/, lesson: 'collections',
    title: { en: 'This collection is read-only', ar: 'هذه المجموعة للقراءة فقط' },
    what: { en: 'A `const` or unmodifiable list cannot change.', ar: 'القائمة `const` أو غير القابلة للتعديل لا تتغير.' },
    fix: { en: 'Make a new one: `[...old, item]`.', ar: 'أنشئ قائمة جديدة: `[...old, item]`.' },
  },
  {
    id: 'plugin', re: /MissingPluginException/, lesson: 'packages',
    title: { en: 'The native part of a plugin is missing', ar: 'الجزء الأصلي من الإضافة غير موجود' },
    what: { en: 'You added a plugin while the app was running, or it does not support this platform.', ar: 'أضفت الإضافة أثناء تشغيل التطبيق، أو أنها لا تدعم هذه المنصة.' },
    fix: { en: 'Stop the app and run it again fully: hot reload cannot add native code.', ar: 'أوقف التطبيق وشغّله من جديد بالكامل: فالـ hot reload لا يضيف كودًا أصليًا.' },
  },
];

export function explain(message: string, code?: string): Advice | undefined {
  return (code && ADVICE.find((a) => a.codes?.includes(code))) || ADVICE.find((a) => a.re?.test(message));
}

/** Reads `lib/run/main.dart:3:8: Error: …` lines from a failed compilation. */
export function parseCompileError(text: string): { file: string; line: number; column: number; message: string }[] {
  return [...text.matchAll(/([\w./-]+\.dart):(\d+):(\d+): Error: ([^\n]*)/g)].map((m) => ({ file: m[1].split('/').pop()!, line: +m[2], column: +m[3], message: m[4] }))
    .filter((e, i, all) => i === all.findIndex((x) => x.file === e.file && x.line === e.line && x.message === e.message));
}
