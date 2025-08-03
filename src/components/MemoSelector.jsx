import React, { useState } from 'react';
import IconPicker from './IconPicker';

const NoteItem = ({ item, level = 0, onUpdateItem, onSelectNote, activeNoteId }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isPickingIcon, setPickingIcon] = useState(false);

  const isNotebook = item.type === 'notebook';

  const handleToggle = () => {
    if (isNotebook) {
      setIsOpen(!isOpen);
    } else {
      onSelectNote(item.id);
    }
  };

  const handleIconClick = (e) => {
    e.stopPropagation();
    if (isNotebook) {
      setPickingIcon(!isPickingIcon);
    }
  };

  const handleSelectIcon = (newIcon) => {
    onUpdateItem(item.id, { icon: newIcon });
    setPickingIcon(false);
  };

  const itemClass = !isNotebook && item.id === activeNoteId ? 'active-note' : '';

  return (
    <div style={{ paddingLeft: `${level * 20}px` }} className={itemClass}>
      <div onClick={handleToggle} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
        <span onClick={handleIconClick}>{item.icon || (isNotebook ? (isOpen ? '📂' : '📁') : '📝')}</span>
        <span style={{ marginLeft: '8px' }}>{item.name}</span>
      </div>
      {isPickingIcon && (
        <IconPicker selectedIcon={item.icon} onSelectIcon={handleSelectIcon} />
      )}
      {isNotebook && isOpen && item.children && (
        <div>
          {item.children.map(child => (
            <NoteItem 
              key={child.id} 
              item={child} 
              level={level + 1} 
              onUpdateItem={onUpdateItem} 
              onSelectNote={onSelectNote}
              activeNoteId={activeNoteId}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const MemoSelector = ({ notes, onNewNotebook, onUpdateItem, onSelectNote, activeNoteId }) => {
  return (
    <aside>
      <div className="memo-selector-header">
        <h2>Memo Select</h2>
        <button onClick={onNewNotebook} className="add-notebook-btn">+</button>
      </div>
      <div>
        {notes.map(item => (
          <NoteItem 
            key={item.id} 
            item={item} 
            onUpdateItem={onUpdateItem} 
            onSelectNote={onSelectNote}
            activeNoteId={activeNoteId}
          />
        ))
      }
      </div>
    </aside>
  );
};

export default MemoSelector;