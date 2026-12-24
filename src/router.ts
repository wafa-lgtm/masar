// Hash routes: #/learn/layout/heading. They work on any static host with no server rules.
import { signal } from '@preact/signals';

export interface Route { page: string; id?: string; anchor?: string; query: URLSearchParams }
function parse(): Route {
  const [path, query] = location.hash.replace(/^#\/?/, '').split('?');
  const [page = '', id, anchor] = path.split('/').map(decodeURIComponent);
  return { page, id, anchor, query: new URLSearchParams(query) };
}
export const route = signal<Route>(parse());
window.addEventListener('hashchange', () => { route.value = parse(); });
export const href = (page = '', id?: string, anchor?: string) => '#/' + [page, id, anchor].filter((x) => x != null && x !== '').map((x) => encodeURIComponent(x!)).join('/');
export const go = (to: string) => { location.hash = to; };
