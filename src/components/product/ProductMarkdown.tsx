import ReactMarkdown from 'react-markdown';

const allowedElements = [
  'p', 'br', 'strong', 'em', 'ul', 'ol', 'li', 'a', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
];

export function ProductMarkdown({ children }: { children: string }) {
  return (
    <div className="prose prose-sm max-w-none text-muted-foreground [overflow-wrap:anywhere] prose-headings:font-display prose-headings:text-foreground prose-p:whitespace-pre-line prose-a:text-primary prose-strong:text-foreground prose-li:whitespace-pre-line">
      <ReactMarkdown
        skipHtml
        allowedElements={allowedElements}
        unwrapDisallowed
        components={{
          h1: 'h3',
          h2: 'h3',
          h3: 'h3',
          h4: 'h4',
          h5: 'h4',
          h6: 'h4',
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
