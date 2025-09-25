import { marked } from 'marked';
import DOMPurify from 'dompurify';

// Configure marked for security and features
marked.setOptions({
  gfm: true, // GitHub Flavored Markdown
  breaks: true, // Convert \n to <br>
});

// Custom renderer for code blocks with syntax highlighting classes
const renderer = new marked.Renderer();

// Override code block rendering to add syntax highlighting classes
renderer.code = function({ text, lang }) {
  const validLanguage = lang && /^[a-zA-Z0-9_+-]*$/.test(lang);
  const className = validLanguage ? `language-${lang}` : '';
  
  return `
    <div class="code-block-wrapper">
      <pre class="bg-muted border rounded-lg p-4 overflow-x-auto"><code class="${className} block font-mono text-sm">${text}</code></pre>
    </div>
  `;
};

// Override blockquote for better styling
renderer.blockquote = function({ text }) {
  return `<blockquote class="border-l-4 border-primary pl-4 italic text-muted-foreground my-4">${text}</blockquote>`;
};

// Override headings for better styling
renderer.heading = function({ text, depth }) {
  const id = text.toLowerCase().replace(/[^\w]+/g, '-');
  const sizes = {
    1: 'text-3xl',
    2: 'text-2xl', 
    3: 'text-xl',
    4: 'text-lg',
    5: 'text-base',
    6: 'text-sm'
  };
  const size = sizes[depth as keyof typeof sizes] || 'text-base';
  
  return `<h${depth} id="${id}" class="${size} font-mono font-semibold mt-6 mb-3 first:mt-0">${text}</h${depth}>`;
};

// Override list items for better styling
renderer.listitem = function({ text }) {
  return `<li class="mb-2">${text}</li>`;
};

// Override paragraphs for better spacing
renderer.paragraph = function({ text }) {
  return `<p class="mb-4 leading-relaxed">${text}</p>`;
};

marked.use({ renderer });

/**
 * Parse markdown content and return sanitized HTML
 */
export function parseMarkdown(content: string): string {
  try {
    // Parse markdown to HTML
    const html = marked.parse(content) as string;
    
    // Sanitize HTML to prevent XSS attacks
    const sanitizedHtml = DOMPurify.sanitize(html, {
      ALLOWED_TAGS: [
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'p', 'br', 'hr',
        'strong', 'em', 'u', 'del', 'ins',
        'a', 'img',
        'ul', 'ol', 'li',
        'blockquote', 'pre', 'code',
        'table', 'thead', 'tbody', 'tr', 'td', 'th',
        'div', 'span'
      ],
      ALLOWED_ATTR: [
        'href', 'title', 'target', 'rel',
        'src', 'alt', 'width', 'height',
        'class', 'id',
        'colspan', 'rowspan'
      ],
      ALLOW_DATA_ATTR: false
    });

    return sanitizedHtml;
  } catch (error) {
    console.error('Error parsing markdown:', error);
    return '<p class="text-destructive">Error parsing content</p>';
  }
}

/**
 * Extract table of contents from markdown content
 */
export function extractTableOfContents(content: string): Array<{id: string, title: string, level: number}> {
  const toc: Array<{id: string, title: string, level: number}> = [];
  
  // Match all headings
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  let match;
  
  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const title = match[2].trim();
    const id = title.toLowerCase().replace(/[^\w]+/g, '-');
    
    toc.push({ id, title, level });
  }
  
  return toc;
}