// Wendy's file.
// Renders a grid of NoteCard components for the logged-in user only.
// Fetch notes using Supabase, filtering by current user (user_id).
// Grid background: #edeeee. Cards laid out with space for view/edit/delete buttons.
// You are free to delete my code and write what pleases you. Its just a guide. You can even use external styling. Check file name
import React from "react";

function NotesGrid({ children }) {
  return (
    <div style={{ background: "#edeeee", display: "flex", flexWrap: "wrap", gap: "1.5rem" }}>
      {children}
    </div>
  );
}

export default NotesGrid;
