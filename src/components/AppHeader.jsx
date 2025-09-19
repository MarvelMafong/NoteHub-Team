// AppHeader.jsx
// Header for the app (no Font Awesome). Uses Montserrat font and out-of-the-box icons.

import React from "react";
import './AppHeader.css';

function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__left">
        <img className="avatar" src="https://i.pravatar.cc/32?img=1" alt="User Avatar" />
        <span className="username">Marvel Mafong</span> 
        <span className="level">| Level 400</span>
      </div>
      <div className="app-header__center">
        <input className="searchbox" type="text" placeholder="Search functionality not implemented. Our heads are hot..." />
      </div>
      <div className="app-header__right">
        <span className="username">Marvel</span>
        <span className="icon" title="Inbox">✉️</span>
        <span className="icon" title="Settings">⚙️</span>
        <span className="points">Points: 1234</span>
        
      </div>
    </header>
  );
}

export default AppHeader;