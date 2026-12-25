# How Masar works

The whole site is static files. The compilers run in the visitor's browser, so a thousand learners cost the same as one: only the downloads.

```
content/  ──build/content.ts──►  small lazy modules, one per lesson and language
Flutter SDK ──tools/build-sdk.mjs──►  public/sdk/*.z  (compilers, gzipped)
                                      public/tracer/  (step debugger)

browser
  page ── src/main.tsx, src/pages, src/components
   ├─ src/store.ts        progress, kept in localStorage
   ├─ src/smart/          error explanations and what to do next
   └─ src/engine/
        session.ts        one compiler, lent to one editor at a time
        engine.ts         talks to the compiler in a Web Worker
        lsp.ts editor.ts  the analyser, and CodeMirror
        trace.ts          the step debugger's timeline
  service worker ── public/sw.js   unpacks *.z, and keeps the site offline
  sandbox.html                     the frame where the learner's program runs
```

## The compiler in the page

`npm run setup` runs the official [`package:dartpad`](https://pub.dev/packages/dartpad) command, which builds the Dart compiler and analyser as WebAssembly together with Flutter's web engine. The script leaves out files the site never loads and compresses the rest. `public/sw.js` unpacks them as they are asked for, so any plain static host will do and no file is too large for GitHub.

- **Run** compiles the program in a worker and starts it in a frame.
- **Hot reload** sends only what changed and keeps the state.
- **Suggestions and problems** come from the same analysis server that VS Code uses. Its first look at a Flutter file takes about ten seconds, so on computers with enough memory it gets a second worker and never holds up a run. Phones analyse only when asked to format.
- **Endless loops** are stopped: the tracer adds a guard to each loop before the program runs.
- **Step through** is a Dart program in `tools/tracer`. It rewrites the learner's code to report every step and the variables at that moment, runs it once, and the page plays the recording forward and back.
- **DevTools** is the real Flutter DevTools, connected to the running program.

## The smart parts

No request leaves the browser, and there is no key to pay for.

| Feature | Where | How |
|---|---|---|
| Error explanations | `src/smart/coach.ts` | Matches analyser codes and message patterns |
| Fix it for me | `src/components/Runner.tsx` | Quick fixes from the analysis server |
| Checks | `content/harness/` | Runs the learner's program and looks at what it did |
| Review | `src/store.ts` | Spaced repetition: 1, 3, 7, 16, 35 days |
| Find your station | `src/pages/Review.tsx` | Questions that get harder until three misses |
| What next | `src/smart/advice.ts` | Questions due, open exercises, repeated mistakes |
| Search | `src/components/Search.tsx` | An index made at build time |

## From one user to many

Today there is one learner per browser and no account. Each step below works alone.

1. **Accounts and sync.** All progress goes through `store`, and `store` saves through a `Backend` with two methods, `load` and `save`. Write a second class that calls your server (Supabase, Firebase or your own), and use it when someone signs in. `Profile` is one JSON document with a `version`, so it fits in one row per user. Merge by time when two devices disagree: every entry has its own date.
2. **More traffic.** Put the site behind a CDN. Files in `assets/` and `sdk/<version>/` never change under the same name, so cache them for a year. Keep `index.html`, `sw.js`, `offline.json` and `sdk/manifest.json` short-lived.
3. **More courses.** A second course is a second `content/` folder with its own `course.yaml`. Add the course id to the addresses and to the progress keys.
4. **More languages.** The texts are `{ en, ar }` pairs in `content/`, in `src/i18n.ts` and in the `tr(…)` calls of the pages. Add the new code to `LANGS` in `build/content.ts` and to the check in `tools/check-content.mjs`, and translate the lessons one by one.
5. **An AI tutor**, if you want one later. It needs a server, because a key in a public page can be stolen. The page already knows the lesson, the code, the error and the hints used, which is what the tutor would need.

## Safety

- The learner's program runs on the site's own address, because the compiler's frame and its service worker need that. That is safe while people run only their own code. A **shared link never runs by itself**: it opens in the editor and waits for Run. Before you add accounts, serve `sandbox.html` and `sdk/` from a separate domain, so that shared code can never reach a signed-in session.
- `sandbox.html` accepts only a folder name inside `sdk/`, and refuses to run inside a page of another site.
- Progress is personal data once it leaves the browser. Say what you store and offer deletion.
