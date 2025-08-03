import React from 'react';

const ICONS = ['📁', '📘', '👤', '📦'];

const IconPicker = ({ selectedIcon, onSelectIcon }) => {
  return (
    <div className="icon-picker">
      {ICONS.map(icon => (
        <span 
          key={icon}
          className={`icon-option ${selectedIcon === icon ? 'selected' : ''}`}
          onClick={() => onSelectIcon(icon)}
        >
          {icon}
        </span>
      ))}
    </div>
  );
};

export default IconPicker;
