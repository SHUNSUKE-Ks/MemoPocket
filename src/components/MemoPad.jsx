import React, { useState, useEffect, useMemo, useRef } from 'react';
import { debounce } from 'lodash';

const getBodyFromContent = (content) => {
  // The content will no longer start with # for the title in the body
  // as title is now a separate input.
  return content || '';
};

const MemoPad = ({ note, onUpdate }) => {
  const bodyTextareaRef = useRef(null);

  const [title, setTitle] = useState(note ? note.name : '');
  const [body, setBody] = useState(note ? getBodyFromContent(note.content) : '');
  const [tags, setTags] = useState(note && note.tags ? note.tags.join(', ') : '');

  const debouncedUpdate = useMemo(() => 
    debounce((noteId, newTitle, newBody, newTags) => {
      // Content will now be just the body, title is separate
      const newContent = newBody;
      onUpdate(noteId, { name: newTitle, content: newContent, tags: newTags });
    }, 500), 
    [onUpdate]
  );

  useEffect(() => {
    if (note) {
      debouncedUpdate(note.id, title, body, tags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''));
    }
    return () => {
      debouncedUpdate.cancel();
    };
  }, [title, body, tags, note, debouncedUpdate]);

  useEffect(() => {
    if (note) {
      setTitle(note.name);
      setBody(getBodyFromContent(note.content));
      setTags(note.tags ? note.tags.join(', ') : '');
    } else {
      setTitle('');
      setBody('');
      setTags('');
    }
  }, [note]);

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      bodyTextareaRef.current.focus();
    }
  };

  if (!note) {
    return <main className="memopad-container">Select a note to edit.</main>;
  }

  return (
    <main className="memopad-container">
      <input
        type="text"
        className="memopad-title-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleTitleKeyDown}
        placeholder="Title"
      />
      <textarea
        ref={bodyTextareaRef}
        className="memopad-body-textarea"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Start writing..."
      />
      <input
        type="text"
        className="memopad-tags-input"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        placeholder="Tags (comma separated)"
      />
    </main>
  );
};

export default MemoPad;