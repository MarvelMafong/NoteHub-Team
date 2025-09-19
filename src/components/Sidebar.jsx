// Daisy's file.
// Navigation sidebar: links to Notes, Profile (static), About, and Logout.
// Primary focus: make Logout button work securely (clears session/token).
// Use sidebar color: #283235ff for sidebar background or a color that matches well.
// Style it nicely to fit the app theme.
import React from "react";

function Sidebar() {
  return (
    <nav style={{  }}>
      {/* Sidebar navigation links */}
      <ul>
        <li>Notes</li> { /* Add actual icons to the names to match what is on the template */ }
        <li>Profile</li>
        <li>About</li>
        <li>Logout</li>
      </ul>
    </nav>
  );
}

export default Sidebar;
