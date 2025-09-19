// Wendy's file.
// Modal that pops up to display full note details when a card is clicked.
// Must show View, Edit, and Delete buttons inside modal as well. Modal bg: #fcfbfb.
import React from "react";

function NoteDetailModal({ note, onClose, onEdit, onDelete }) {
  return (
    <div style={{
      background: "#fcfbfb",
      borderRadius: "12px",
      padding: "2rem",
      boxShadow: "0 2px 14px #e1eaf0"
    }}>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <div style={{ display: "flex", gap: "1em" }}>
        <button onClick={onEdit}>Edit</button>
        <button onClick={onDelete}>Delete</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default NoteDetailModal;
