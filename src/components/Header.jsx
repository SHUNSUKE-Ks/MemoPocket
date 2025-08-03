import React from 'react';

const Header = ({ onNewNote }) => {
  return (
    <header className="header">
      <div className="left-controls">
        <button className="menu-btn">≡</button>
        <button className="nav-btn">‹</button>
        <button className="nav-btn">›</button>
        <button className="refresh-btn">↻</button>
      </div>
      
      <div className="search-container">
        <input type="search" placeholder="検索" className="search-input" />
      </div>
      
      <div className="right-controls">
        <button className="new-note-btn" onClick={onNewNote}>新しいノート</button>
        <button className="icon-btn">📥</button> {/* Placeholder for JSON import */}
        <button className="icon-btn">📤</button> {/* Placeholder for JSON export */}
        <button className="icon-btn">⚙️</button>
      </div>
    </header>
  );
};

export default Header;
