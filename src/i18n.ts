import { computed, effect } from '@preact/signals';
import { store } from './store';

export type Lang = 'en' | 'ar';
const strings = {
  tagline: ['Learn Flutter from zero', 'تعلّم Flutter من الصفر'],
  learn: ['Map', 'الخريطة'], playground: ['Playground', 'المختبر الحر'], lab: ['Debug lab', 'ورشة الأخطاء'], languages: ['Other languages', 'لغات أخرى'],
  resources: ['Resources', 'المصادر والشهادات'], review: ['Review', 'المراجعة'], more: ['Menu', 'القائمة'], errors: ['Error guide', 'دليل الأخطاء'],
  search: ['Search', 'بحث'], searchHint: ['Search lessons, errors and tools', 'ابحث في الدروس والأخطاء والأدوات'], noResults: ['Nothing found. Try one word, such as “list” or “overflow”.', 'لا نتائج. جرّب كلمة واحدة مثل «قائمة» أو overflow.'],
  start: ['Start here', 'ابدأ من هنا'], continue: ['Continue', 'تابع'], next: ['Next', 'التالي'], previous: ['Previous', 'السابق'],
  minutes: ['min', 'دقيقة'], lessonDone: ['Mark as done', 'أنهيت الدرس'], done: ['Done', 'مكتمل'], undo: ['Undo', 'تراجع'],
  run: ['Run', 'تشغيل'], stop: ['Stop', 'إيقاف'], reload: ['Hot reload', 'إعادة تحميل سريعة'], restart: ['Restart', 'إعادة تشغيل'], format: ['Format', 'تنسيق'], reset: ['Reset', 'استعادة'],
  step: ['Step through', 'تتبّع خطوة خطوة'], check: ['Check my answer', 'تحقق من حلي'], edit: ['Edit and run', 'عدّل وشغّل'], copy: ['Copy', 'نسخ'], copied: ['Copied', 'نُسخ'],
  output: ['Output', 'المخرجات'], problems: ['Problems', 'المشكلات'], noOutput: ['Run the program to see its output here.', 'شغّل البرنامج لترى مخرجاته هنا.'], finishedSilent: ['The program ended and printed nothing.', 'انتهى البرنامج ولم يطبع شيئًا.'],
  didNotCompile: ['Nothing ran: the program does not compile yet. Start with the first problem.', 'لم يُنفَّذ شيء: البرنامج لا يُترجَم بعد. ابدأ بالمشكلة الأولى.'],
  preview: ['Preview', 'المعاينة'], previewEmpty: ['Your app appears here.', 'يظهر تطبيقك هنا.'],
  downloading: ['Downloading the compiler (once only)', 'تنزيل المترجم (مرة واحدة فقط)'], starting: ['Starting the compiler', 'تشغيل المترجم'], compiling: ['Compiling', 'جارٍ الترجمة'], checking: ['Checking', 'جارٍ التحقق'], tracing: ['Recording each step', 'تسجيل كل خطوة'],
  runDart: ['The first run downloads the Dart compiler, about 7 MB.', 'التشغيل الأول ينزّل مترجم Dart، نحو 7 ميغابايت.'],
  runFlutter: ['The first run downloads the Flutter compiler, about 40 MB.', 'التشغيل الأول ينزّل مترجم Flutter، نحو 40 ميغابايت.'],
  engineMissing: ['The compiler files are not on this server yet. Run “npm run setup” before you build the site, or use DartPad for now.', 'ملفات المترجم غير موجودة على هذا الخادم بعد. نفّذ “npm run setup” قبل بناء الموقع، أو استخدم DartPad حاليًا.'],
  engineBrowser: ['This browser window cannot start the compiler. Use a current browser outside private mode, over https or localhost.', 'لا تستطيع نافذة المتصفح هذه تشغيل المترجم. استخدم متصفحًا حديثًا خارج الوضع الخاص، عبر https أو localhost.'],
  engineError: ['The compiler did not start.', 'لم يبدأ المترجم.'], retry: ['Try again', 'أعد المحاولة'], openDartpad: ['Open DartPad', 'افتح DartPad'],
  exercise: ['Exercise', 'تمرين'], hint: ['Show a hint', 'أظهر تلميحًا'], nextHint: ['Next hint', 'التلميح التالي'], hintLabel: ['Hint', 'تلميح'], solution: ['Show a solution', 'أظهر حلًا'], hideSolution: ['Hide the solution', 'أخفِ الحل'],
  allPassed: ['All checks passed. Well done.', 'نجحت كل الاختبارات. أحسنت.'], someFailed: ['Not yet. Look at the checks marked below.', 'ليس بعد. انظر إلى الاختبارات المعلّمة أدناه.'], notRun: ['Not checked yet', 'لم يُتحقق بعد'],
  missingName: ['The checks look for a name that your code does not have:', 'تبحث الاختبارات عن اسم غير موجود في كودك:'],
  quiz: ['Check yourself', 'اختبر نفسك'], right: ['Right.', 'صحيح.'], wrong: ['Not quite.', 'ليس تمامًا.'], quizLater: ['This question will come back in Review.', 'سيعود هذا السؤال في المراجعة.'],
  what: ['What it means', 'ما معناه'], fix: ['How to fix it', 'كيف تصلحه'], readLesson: ['Read the lesson', 'اقرأ الدرس'], line: ['Line', 'السطر'], original: ['Compiler message', 'رسالة المترجم'],
  quickFix: ['Fix it for me', 'أصلحه لي'],
  variables: ['Variables', 'المتغيرات'], callStack: ['Call stack', 'مكدس الاستدعاءات'], stepOf: ['Step', 'الخطوة'], of: ['of', 'من'], stepBack: ['Step back', 'خطوة للخلف'], stepNext: ['Step forward', 'خطوة للأمام'], first: ['First step', 'أول خطوة'], lastStep: ['Last step', 'آخر خطوة'], play: ['Play', 'تشغيل تلقائي'], pause: ['Pause', 'إيقاف مؤقت'], closeSteps: ['Back to editing', 'العودة إلى التحرير'],
  returned: ['returned', 'أرجعت'], threw: ['threw', 'رمت'], stepLimit: ['Recording stopped after 1,500 steps. A loop may never end.', 'توقف التسجيل بعد 1500 خطوة. ربما توجد حلقة لا تنتهي.'], noVariables: ['No variables yet', 'لا متغيرات بعد'],
  nowRunning: ['about to run', 'سيُنفَّذ الآن'],
  theme: ['Theme', 'المظهر'], light: ['Light', 'فاتح'], dark: ['Dark', 'داكن'], auto: ['Same as device', 'مثل الجهاز'],
  dueNow: ['questions to review', 'أسئلة للمراجعة'], streak: ['days in a row', 'أيام متتالية'], exercisesSolved: ['exercises solved', 'تمارين محلولة'], stationsDone: ['stations done', 'محطات مكتملة'],
  devtools: ['DevTools', 'أدوات DevTools'], share: ['Share link', 'رابط مشاركة'], download: ['Download', 'تنزيل'], examples: ['Examples', 'أمثلة'], width: ['Width', 'العرض'], phone: ['Phone', 'هاتف'], tablet: ['Tablet', 'لوحي'], full: ['Full width', 'العرض الكامل'], small: ['Small phone', 'هاتف صغير'],
  close: ['Close', 'إغلاق'], openCode: ['Code', 'الكود'], skip: ['Skip to content', 'انتقل إلى المحتوى'], console: ['Console', 'وحدة التحكم'],
  loading: ['Loading', 'جارٍ التحميل'], notFound: ['This page does not exist.', 'هذه الصفحة غير موجودة.'], backToMap: ['Back to the map', 'العودة إلى الخريطة'], loadFailed: ['This part did not load. Check your connection and try again.', 'لم يُحمَّل هذا الجزء. تحقق من الاتصال وأعد المحاولة.'],
} satisfies Record<string, [string, string]>;

const detected: Lang = navigator.language?.startsWith('ar') ? 'ar' : 'en';
export const lang = computed<Lang>(() => store.p.settings.lang ?? detected);
export const t = (key: keyof typeof strings) => strings[key][lang.value === 'ar' ? 1 : 0];
export const pick = (b: { en: string; ar: string }) => b[lang.value];
/** Small helper for text that appears once: tr('English', 'عربي'). */
export const tr = (en: string, ar: string) => (lang.value === 'ar' ? ar : en);

effect(() => {
  document.documentElement.lang = lang.value;
  document.documentElement.dir = lang.value === 'ar' ? 'rtl' : 'ltr';
});
effect(() => {
  const theme = store.p.settings.theme;
  if (theme) document.documentElement.dataset.theme = theme; else delete document.documentElement.dataset.theme;
});
