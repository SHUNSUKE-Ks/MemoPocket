import React, { useState, useEffect, useRef } from 'react';
import IconPicker from './IconPicker';

const NewNotebookDialog = ({ isOpen, onClose, onCreate }) => {
  const [name, setName] = useState('New Folder');
  const [icon, setIcon] = useState('📁');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // When the dialog opens, focus the input and select its content
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCreate = () => {
    onCreate(name, icon);
    onClose();
    // Reset state for next time
    setName('New Folder');
    setIcon('📁');
  };

  return (
    <div className="dialog-overlay">
      <div className="dialog-content">
        <h3>Create New Notebook</h3>
        <label>
          Name:
          <input 
            ref={inputRef}
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
        </label>
        <label>
          Icon:
          <IconPicker selectedIcon={icon} onSelectIcon={setIcon} />
        </label>
        <div className="dialog-actions">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleCreate}>Create</button>
        </div>
      </div>
    </div>
  );
};

export default NewNotebookDialog;
