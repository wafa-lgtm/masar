# Masar · مسار

A website that teaches Flutter from zero until you can build and publish a whole app. It is in English and Arabic, and it has the real Dart and Flutter compilers inside the page, so you can run, break and fix programs without installing anything.

**Open it: https://wafa-lgtm.github.io/masar/**

موقع يعلّم Flutter من الصفر حتى تبني تطبيقًا كاملًا وتنشره، بالعربية والإنجليزية، وفيه مترجما Dart وFlutter الحقيقيان داخل الصفحة.

## What is in it

| Part | What you do there |
|---|---|
| Map | 45 lessons on seven lines: start, Dart, screens, data, debugging, compile and ship, and one whole app |
| Editor in every lesson | Run Dart and Flutter, hot reload, and step through a Dart program line by line while watching its variables |
| Playground | Write any program, start from 10 examples, open Flutter DevTools, share a link |
| Debug lab | 16 programs with a real bug to find |
| Review | Questions come back after 1, 3, 7, 16 and 35 days |
| Error guide | Paste an error message and read what it means and how to fix it |
| Other languages | What else you could use, by operating system |
| Resources | Free certificates, with what each one is really worth, and free places to learn |

The help is built in: error explanations, hints one step at a time, and automatic checks of your code. Nothing needs an account or a paid key. Progress stays in your browser, and Settings can save it to a file.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.18 or newer and [Flutter](https://docs.flutter.dev/install). The site was built and tested with Flutter 3.50.4.

```bash
npm install
```

Build the compilers that run in the page. This takes a few minutes, and you do it once:

```bash
npm run setup
```

Start the site, then open the address it prints:

```bash
npm run dev
```

Without `npm run setup` the lessons still open, but the Run buttons do not work.

## Put it online

The site is only static files, so any static host works. There is no server.

**GitHub Pages** (the choice for this project)

1. In **Settings → Pages**, choose **GitHub Actions** as the source. You do this once.
2. In **Actions → Deploy**, press **Run workflow** after each change you want online. Untick **publish** to only test the build.

A copy of this repository must be public too, because Pages on a private one needs a paid plan.

GitHub's guideline is 100 GB of traffic a month, enough for about 2,000 new learners who download both compilers. After that visit the compilers come from their own browser. Firebase Hosting's free plan allows 360 MB a day, which is about 8 new learners. If the site needs accounts later, Firebase can provide them while the pages stay on GitHub.

**Any other host**

```bash
npm run build
```

Upload the `dist` folder, about 67 MB. It works from a subfolder too. The host must use `https`, because browsers allow service workers only there and on `localhost`. A visitor downloads the compiler only when they first press Run: about 7 MB for Dart or 40 MB for Flutter, and then it stays in their browser and works offline.

## Check it

| Command | What it proves |
|---|---|
| `npm run check:content` | Every lesson exists in both languages, and the real Dart analyser accepts every program |
| `npm run check:exercises` | In a real browser: every sample runs, every solution passes its checks, and no starting code does |
| `npm run build` | The types are right and the site builds |

`check:exercises` needs a Chromium browser. Set `CHROMIUM_CHANNEL=chrome` to use your own Chrome, or `CHROMIUM_PATH` to point at one.

## Change it

- [Write lessons, exercises and lab bugs](docs/AUTHORING.md)
- [How it works, and how to grow it to many users](docs/ARCHITECTURE.md)

## Licences

The site includes the official Dart, Flutter and DevTools builds (BSD 3-Clause), CodeMirror, Preact and Marked (MIT), and the fonts Readex Pro, IBM Plex and JetBrains Mono (SIL Open Font License). Each build lists them in `licenses.txt`, linked from Settings. Masar is not made or endorsed by Google.

This repository has no licence of its own yet, so nobody else may reuse its text or code. Add a `LICENSE` file if you want to allow that.
