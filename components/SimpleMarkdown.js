'use client';

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default function SimpleMarkdown({ content }) {
  const renderMarkdown = (text) => {
    // Split into blocks by double newline
    const blocks = text.split(/\n\n+/);
    return blocks.map((block, i) => {
      const trimmed = block.trim();
      if (!trimmed) return null;

      // Code block
      if (trimmed.startsWith('```')) {
        const lines = trimmed.split('\n');
        const lang = lines[0].replace('```', '').trim();
        const code = lines.slice(1, -1).join('\n');
        return (
          <pre key={i} style={{
            background: 'var(--bg-primary)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '12px 16px',
            overflowX: 'auto',
            margin: '8px 0',
            fontSize: '0.85em',
            fontFamily: "'SF Mono', 'Fira Code', monospace",
          }}>
            <code>{code}</code>
          </pre>
        );
      }

      // Table
      if (trimmed.includes('|') && trimmed.split('\n').length > 1) {
        const rows = trimmed.split('\n').filter(r => r.trim());
        const isTable = rows.length >= 2 && rows[1].includes('---');
        if (isTable) {
          const headers = rows[0].split('|').filter(c => c.trim()).map(c => c.trim());
          const dataRows = rows.slice(2);
          return (
            <table key={i} style={{
              width: '100%',
              borderCollapse: 'collapse',
              margin: '8px 0',
              fontSize: '0.9em',
            }}>
              <thead>
                <tr>
                  {headers.map((h, j) => (
                    <th key={j} style={{
                      textAlign: 'left',
                      padding: '6px 10px',
                      borderBottom: '1px solid var(--border)',
                      color: 'var(--accent-light)',
                      fontWeight: 600,
                    }}
                      dangerouslySetInnerHTML={{ __html: inlineMarkdown(h) }}
                    />
                  ))}
                </tr>
              </thead>
              <tbody>
                {dataRows.map((row, ri) => {
                  const cells = row.split('|').filter(c => c.trim()).map(c => c.trim());
                  return (
                    <tr key={ri}>
                      {cells.map((cell, ci) => (
                        <td key={ci} style={{
                          padding: '6px 10px',
                          borderBottom: '1px solid var(--border)',
                          color: 'var(--text-primary)',
                        }}
                          dangerouslySetInnerHTML={{ __html: inlineMarkdown(cell) }}
                        />
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          );
        }
      }

      // Unordered list
      if (trimmed.split('\n').every(l => l.trim().startsWith('- ') || l.trim().startsWith('* '))) {
        const items = trimmed.split('\n').map(l => l.trim().replace(/^[-*]\s/, ''));
        return (
          <ul key={i} style={{ paddingLeft: '1.2rem', margin: '6px 0' }}>
            {items.map((item, j) => (
              <li key={j} style={{ margin: '3px 0' }}
                dangerouslySetInnerHTML={{ __html: inlineMarkdown(item) }}
              />
            ))}
          </ul>
        );
      }

      // Ordered list
      if (trimmed.split('\n').every(l => /^\d+\.\s/.test(l.trim()))) {
        const items = trimmed.split('\n').map(l => l.trim().replace(/^\d+\.\s/, ''));
        return (
          <ol key={i} style={{ paddingLeft: '1.2rem', margin: '6px 0' }}>
            {items.map((item, j) => (
              <li key={j} style={{ margin: '3px 0' }}
                dangerouslySetInnerHTML={{ __html: inlineMarkdown(item) }}
              />
            ))}
          </ol>
        );
      }

      // Regular paragraph (may contain mixed list items)
      const lines = trimmed.split('\n');
      return (
        <div key={i} style={{ margin: '6px 0' }}>
          {lines.map((line, li) => {
            const t = line.trim();
            if (t.startsWith('- ') || t.startsWith('* ')) {
              return (
                <div key={li} style={{ paddingLeft: '1rem', margin: '2px 0' }}>
                  <span style={{ marginRight: '6px' }}>•</span>
                  <span dangerouslySetInnerHTML={{ __html: inlineMarkdown(t.replace(/^[-*]\s/, '')) }} />
                </div>
              );
            }
            if (/^\d+\.\s/.test(t)) {
              const num = t.match(/^(\d+)\./)[1];
              return (
                <div key={li} style={{ paddingLeft: '1rem', margin: '2px 0' }}>
                  <span style={{ marginRight: '6px' }}>{num}.</span>
                  <span dangerouslySetInnerHTML={{ __html: inlineMarkdown(t.replace(/^\d+\.\s/, '')) }} />
                </div>
              );
            }
            return (
              <p key={li} style={{ margin: '2px 0' }}
                dangerouslySetInnerHTML={{ __html: inlineMarkdown(t) }}
              />
            );
          })}
        </div>
      );
    });
  };

  const inlineMarkdown = (text) => {
    let html = escapeHtml(text);
    // Bold
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong style="color: var(--accent-light); font-weight: 600;">$1</strong>');
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code style="background: rgba(108,92,231,0.15); padding: 2px 6px; border-radius: 4px; font-size: 0.85em; font-family: monospace;">$1</code>');
    // Italic
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    return html;
  };

  return <div className="text-sm leading-relaxed">{renderMarkdown(content)}</div>;
}
