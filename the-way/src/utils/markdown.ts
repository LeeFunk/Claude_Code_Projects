// Lightweight markdown-to-HTML for the journal aesthetic
// Handles: headers, bold, italic, lists, paragraphs, blockquotes

export function renderMarkdown(text: string): string {
  if (!text) return '';

  let html = text
    // Escape HTML
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

    // Headers
    .replace(/^##### (.+)$/gm, '<h5 class="layer-h5">$1</h5>')
    .replace(/^#### (.+)$/gm, '<h4 class="layer-h4">$1</h4>')
    .replace(/^### (.+)$/gm, '<h3 class="layer-h3">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="layer-h2">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="layer-h1">$1</h1>')

    // Horizontal rules
    .replace(/^---$/gm, '<hr class="layer-hr" />')

    // Bold and italic
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')

    // Inline code
    .replace(/`(.+?)`/g, '<code class="layer-code">$1</code>')

    // Blockquotes
    .replace(/^&gt; (.+)$/gm, '<blockquote class="layer-quote">$1</blockquote>')

    // Unordered lists
    .replace(/^- (.+)$/gm, '<li class="layer-li">$1</li>')

    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, '<li class="layer-li-ordered">$1</li>');

  // Wrap consecutive <li> elements in <ul> or <ol>
  html = html.replace(
    /((?:<li class="layer-li">.+<\/li>\n?)+)/g,
    '<ul class="layer-ul">$1</ul>'
  );
  html = html.replace(
    /((?:<li class="layer-li-ordered">.+<\/li>\n?)+)/g,
    '<ol class="layer-ol">$1</ol>'
  );

  // Paragraphs - wrap remaining lines that aren't already wrapped
  html = html
    .split('\n\n')
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      if (
        trimmed.startsWith('<h') ||
        trimmed.startsWith('<ul') ||
        trimmed.startsWith('<ol') ||
        trimmed.startsWith('<blockquote') ||
        trimmed.startsWith('<hr')
      ) {
        return trimmed;
      }
      // Replace single newlines with <br> within paragraphs
      return `<p class="layer-p">${trimmed.replace(/\n/g, '<br />')}</p>`;
    })
    .join('\n');

  return html;
}
