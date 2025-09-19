// Wendy's file.
// Represents a single note card in the grid.
// Card bg: #edeeee, footer: #fcfbfb, border: #eaf1f1.
// Always display View, Edit, Delete buttons. Clicking 'View' opens NoteDetailModal.
import React from "react";

function NoteCard({ note, onView, onEdit, onDelete }) {
  return (
    <div style={{
      background: "#edeeee",
      border: "1.5px solid #eaf1f1",
      borderRadius: "12px",
      minWidth: "180px",
      minHeight: "130px",
      margin: "10px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }}>
      <div>
        <h3>{note.title}</h3>
        <p>{note.preview}</p>
      </div>
      <div style={{ background: "#fcfbfb", padding: "0.75em", display: "flex", justifyContent: "space-between" }}>
        <button onClick={onView}>View</button>
        <button onClick={onEdit}>Edit</button>
        <button onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}

export default NoteCard;
