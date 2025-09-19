// Gilbert's file.
// Triggers EditNoteModal for editing this note, only for notes owned by logged-in user.
// Should be present both on NoteCard and inside NoteDetailModal.
import React from "react";

function EditNoteButton({ onClick }) {
  return (
    <button onClick={onClick}>Edit</button>
  );
}

export default EditNoteButton;
