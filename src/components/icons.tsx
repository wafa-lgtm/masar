const paths: Record<string, string> = {
  play: 'M7 4.5v15l12-7.5z', stop: 'M6 6h12v12H6z', reload: 'M13 2 5 14h6l-1 8 9-13h-6z', restart: 'M5 12a7 7 0 1 0 2.2-5.1M7 3v4h4',
  step: 'M4 7h9M4 12h6M4 17h9M16 8l4 4-4 4', format: 'M4 6h16M8 11h12M8 16h9M4 21h16', reset: 'M4 9h10a5 5 0 0 1 0 10H8M8 5 4 9l4 4',
  check: 'm5 12.5 4.5 4.5L19 7.5', x: 'M6 6l12 12M18 6 6 18', hint: 'M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.7.6-1 1.2-1 2h-5c0-.8-.3-1.4-1-2z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5', menu: 'M4 7h16M4 12h16M4 17h16', next: 'm9 5 7 7-7 7', prev: 'm15 5-7 7 7 7', first: 'm17 5-7 7 7 7M7 5v14', last: 'm7 5 7 7-7 7M17 5v14',
  pause: 'M8 5v14M16 5v14', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', bug: 'M8 9a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0zM4 13h4M16 13h4M5 7l3 2M19 7l-3 2M5 19l3-2M19 19l-3-2M10 5 9 3M14 5l1-2',
  code: 'm8 7-5 5 5 5M16 7l5 5-5 5', external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6', sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
  moon: 'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z', download: 'M12 4v11M7 11l5 5 5-5M5 20h14', share: 'M12 15V4M8 7l4-4 4 4M5 12v8h14v-8', info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 8h.01', warn: 'M12 4 2.5 20h19zM12 10v4M12 17h.01',
};
const solid = new Set(['play', 'stop', 'reload']);
/** Icons that point along the reading direction flip in Arabic. */
const directional = new Set(['next', 'prev', 'first', 'last', 'step', 'reset']);
export const Icon = ({ name, size = 18, fixed = false }: { name: string; size?: number; fixed?: boolean }) => (
  <svg class={`icon${directional.has(name) && !fixed ? ' flip' : ''}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
    fill={solid.has(name) ? 'currentColor' : 'none'} stroke={solid.has(name) ? 'none' : 'currentColor'} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d={paths[name]} /></svg>
);
