import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import MemoSelector from './components/MemoSelector';
import Outline from './components/Outline';
import MemoPad from './components/MemoPad';
import NewNotebookDialog from './components/NewNotebookDialog';
import './index.css';

const findNote = (notes, noteId) => {
  for (const item of notes) {
    if (item.id === noteId) return item;
    if (item.children) {
      const found = findNote(item.children, noteId);
      if (found) return found;
    }
  }
  return null;
};

const updateItemInTree = (items, itemId, updatedProps) => {
  return items.map(item => {
    if (item.id === itemId) {
      return { ...item, ...updatedProps, updatedAt: new Date().toISOString() };
    }
    if (item.children) {
      return { ...item, children: updateItemInTree(item.children, itemId, updatedProps) };
    }
    return item;
  });
};

function App() {
  const [notes, setNotes] = useState([
    { id: 'nb1', type: 'notebook', name: 'My Notebook', icon: '📁', children: [
      { id: 'note1', type: 'note', name: 'Welcome to MyMemo', content: '# Welcome to MyMemo\nThis is a sample note.\n## Features\n- Write notes\n- Create notebooks\n### Sub-feature\n- Like this one', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), tags: ['react', 'memo'] }
    ]}
  ]);
  const [activeNoteId, setActiveNoteId] = useState('note1');
  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleNewNote = useCallback(() => {
    const now = new Date().toISOString();
    const newNote = {
      id: `note${Date.now()}`,
      type: 'note',
      name: 'New Note',
      content: '# New Note',
      createdAt: now,
      updatedAt: now,
      tags: []
    };
    setNotes(prevNotes => [...prevNotes, newNote]);
    setActiveNoteId(newNote.id);
  }, []);

  const handleOpenDialog = () => setDialogOpen(true);
  const handleCloseDialog = () => setDialogOpen(false);

  const handleCreateNotebook = useCallback((name, icon) => {
    const newNotebook = {
      id: `nb${Date.now()}`,
      type: 'notebook',
      name: name,
      icon: icon,
      children: []
    };
    setNotes(prevNotes => [...prevNotes, newNotebook]);
    handleCloseDialog();
  }, []);

  const handleUpdateItem = useCallback((itemId, updatedProps) => {
    setNotes(prevNotes => updateItemInTree(prevNotes, itemId, updatedProps));
  }, []);

  const activeNote = findNote(notes, activeNoteId);

  return (
    <div className="app-container">
      <Header onNewNote={handleNewNote} />
      <div className="main-content">
        <MemoSelector 
          notes={notes} 
          onNewNotebook={handleOpenDialog} 
          onUpdateItem={handleUpdateItem}
          onSelectNote={setActiveNoteId}
          activeNoteId={activeNoteId}
        />
        <MemoPad 
          key={activeNoteId} 
          note={activeNote}
          onUpdate={handleUpdateItem}
        />
        <Outline note={activeNote} />
      </div>
      <NewNotebookDialog 
        isOpen={isDialogOpen} 
        onClose={handleCloseDialog} 
        onCreate={handleCreateNotebook} 
      />
    </div>
  );
}

export default App;