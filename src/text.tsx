/** Renders `code` and **bold** marks inside a plain string. */
export function inlineCode(text: string) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part) =>
    part.startsWith('`') ? <code dir="ltr">{part.slice(1, -1)}</code> : part.startsWith('**') ? <b>{part.slice(2, -2)}</b> : part);
}
export const Html = ({ html, as: Tag = 'div', class: cls }: { html: string; as?: any; class?: string }) => <Tag class={cls} dangerouslySetInnerHTML={{ __html: html }} />;
