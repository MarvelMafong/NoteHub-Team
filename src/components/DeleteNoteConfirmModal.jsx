// Gilbert's file.
// Confirmation dialog/modal to confirm deleting a note.
// Upon confirmation, deletes note from Supabase, updates NotesGrid.
import React from "react";

function DeleteNoteConfirmModal({ onConfirm, onCancel }) {
  return (
    <div style={{ background: "#fcfbfb", padding: "2rem", borderRadius: "15px" }}>
      <p>Are you sure you want to delete this note?</p>
      <button onClick={onConfirm}>Yes, Delete</button>
      <button onClick={onCancel}>Cancel</button>
    </div>
  );
}

export default DeleteNoteConfirmModal;
