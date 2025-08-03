import React from 'react';

const Outline = ({ note }) => {
  if (!note) {
    return <aside className="outline-container">No note selected.</aside>;
  }

  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    return new Date(isoString).toLocaleString();
  };

  const charCount = note.content ? note.content.length : 0;
  const charCountNoSpaces = note.content ? note.content.replace(/\s/g, '').length : 0;

  const getHeadings = (content) => {
    if (!content) return [];
    const lines = content.split('\n');
    const headings = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.startsWith('# ')) {
        headings.push({ level: 1, text: line.substring(2), lineNumber: i });
      } else if (line.startsWith('## ')) {
        headings.push({ level: 2, text: line.substring(3), lineNumber: i });
      } else if (line.startsWith('### ')) {
        headings.push({ level: 3, text: line.substring(4), lineNumber: i });
      } else if (line.startsWith('#### ')) {
        headings.push({ level: 4, text: line.substring(5), lineNumber: i });
      }
    }
    return headings;
  };

  const headings = getHeadings(note.content);

  return (
    <aside className="outline-container">
      <div className="info-panel">
        <h3>Information</h3>
        <div><strong>Created:</strong> {formatDate(note.createdAt)}</div>
        <div><strong>Updated:</strong> {formatDate(note.updatedAt)}</div>
        <div><strong>Characters:</strong> {charCount}</div>
        <div><strong>(No Spaces):</strong> {charCountNoSpaces}</div>
      </div>
      <div className="tags-panel">
        <h3>Tags</h3>
        {note.tags && note.tags.length > 0 ? (
          <div className="tag-list">
            {note.tags.map((tag, index) => (
              <span key={index} className="tag-pill">{tag}</span>
            ))}
          </div>
        ) : (
          <p>No tags.</p>
        )}
      </div>
      <div className="toc-panel">
        <h3>Table of Contents</h3>
        {headings.length > 0 ? (
          <ul>
            {headings.map((heading, index) => (
              <li 
                key={index} 
                className={`toc-level-${heading.level}`}
              >
                {heading.text}
              </li>
            ))}
          </ul>
        ) : (
          <p>No headings found.</p>
        )}
      </div>
    </aside>
  );
};

export default Outline;
