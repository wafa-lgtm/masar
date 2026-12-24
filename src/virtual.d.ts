type Bi = { en: string; ar: string };
interface CourseLesson { id: string; minutes: number; title: Bi; summary: Bi; exercises: string[]; quiz: number }
interface CourseModule { id: string; color: string; title: Bi; about: Bi; lessons: CourseLesson[] }
interface Exercise { id: string; kind: 'dart' | 'flutter'; title: string; task: string; hints: string[]; checks: string[]; start: string; solution: string; check: string }
interface LabItem extends Exercise { level: number; topic: string }
interface Question { id: string; q: string; options: string[]; answer: number; why: string }
interface BankQuestion extends Question { lesson: string; module: string }
type Block =
  | { t: 'html'; html: string }
  | { t: 'box'; kind: 'note' | 'tip' | 'warn' | 'deep'; title: string; html: string }
  | { t: 'os'; tabs: { os: string; html: string }[] }
  | { t: 'run' | 'show'; id: string; code: string; html: string; kind: 'dart' | 'flutter' }
  | ({ t: 'exercise' } & Exercise);
interface Lesson { id: string; title: string; summary: string; blocks: Block[]; quiz: Question[] }
interface SearchEntry { id: string; title: string; head: string; anchor: string; text: string }

declare module 'virtual:course' { const c: CourseModule[]; export default c }
declare module 'virtual:lesson-loaders' { const l: Record<string, () => Promise<{ default: Lesson }>>; export default l }
declare module 'virtual:lab-en' { const l: LabItem[]; export default l }
declare module 'virtual:lab-ar' { const l: LabItem[]; export default l }
declare module 'virtual:search-en' { const s: SearchEntry[]; export default s }
declare module 'virtual:search-ar' { const s: SearchEntry[]; export default s }
declare module 'virtual:quiz-en' { const q: BankQuestion[]; export default q }
declare module 'virtual:quiz-ar' { const q: BankQuestion[]; export default q }

interface LanguageData {
  matrix: ({ name: string; lang: string; url: string } & Record<'web' | 'android' | 'ios' | 'windows' | 'macos' | 'linux', 'yes' | 'part' | 'no'>)[];
  systems: { id: string; name: Bi; need: Bi; first: Bi; flutter: Bi; options: { name: string; lang: string; url: string; what: Bi }[] }[];
}
interface ResourceData {
  checked: string;
  certificates: { name: Bi; by: string; url: string; url_ar?: string; tier: 'flutter' | 'general' | 'student'; gives: Bi; how: Bi; catch: Bi }[];
  traps: Bi[];
  learn: { title: Bi; items: { name: string; url: string; what: Bi }[] }[];
}
declare module 'virtual:languages' { const d: LanguageData; export default d }
declare module 'virtual:resources' { const d: ResourceData; export default d }
