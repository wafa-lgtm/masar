---
title: Publish on the web
summary: From a folder on your computer to an address anyone can open.
minutes: 10
---
The web is the quickest way to show your app to somebody: no store, no waiting, just a link.

## Build

```bash
flutter build web
```

The result is in `build/web`: plain files that any web server can deliver. Try them as a visitor would. Opening `index.html` with a double click does not work, because browsers block it:

```bash
cd build/web && python3 -m http.server 8000
```

Then open `http://localhost:8000`.

| Option | For |
|---|---|
| `--wasm` | WebAssembly for browsers that can use it, JavaScript for the rest |
| `--base-href /shop/` | The app lies in a subfolder |
| `--web-content-hash` | Visitors get new versions at once, without an old copy from the cache |
| `--source-maps` | Readable stack traces. Don’t put these files on the public server |

## GitHub Pages, free

A project page has the address `https://name.github.io/shop/`. It is a subfolder, so the base href must match **the name of the repository**, with a slash at both ends:

```bash
flutter build web --base-href /shop/ --web-content-hash
```

Upload the contents of `build/web`. The last lesson of this line does it with every push.

On a free account, Pages needs a **public** repository.

:::warn A white page?
Open the browser console with <kbd>F12</kbd>. Red `404` lines for `main.dart.js` mean that the base href is wrong. This is by far the most common mistake.
:::

## Other free homes

**Firebase Hosting** (`firebase init hosting`, folder `build/web`, answer yes to “single-page app”, then `firebase deploy`), **Netlify**, **Cloudflare Pages** and **Vercel** all take the finished folder. The free limits change now and then, so look before you choose.

## Good addresses

By default, addresses look like `/#/books/42`. For `/books/42`:

```dart
import 'package:flutter_web_plugins/url_strategy.dart';

void main() {
  usePathUrlStrategy();
  runApp(const MyApp());
}
```

The server must then answer every address with `index.html`. GitHub Pages cannot do that by itself, so keep the `#` there.

## Before you share the link

- Set title, description and icon in `web/index.html` and `web/manifest.json`.
- Try Chrome, Firefox, Safari, and a real phone.
- Use the app with the keyboard alone.
- Look at the size in the Network tab. The first visit loads a few megabytes.

:::note When is Flutter on the web a good idea?
For **apps** behind a link: dashboards, tools, editors, games. For pages that should be found by search engines, such as blogs and shops, ordinary HTML is the better choice. Flutter draws on a canvas, and there is little text for a search engine to read.
:::
