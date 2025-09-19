// Gilbert's file.
// Triggers DeleteNoteConfirmModal for this note. Only works for user's own notes.
// Present on cards and inside NoteDetailModal.
import React from "react";

function DeleteNoteButton({ onClick }) {
  return (
    <button onClick={onClick}>Delete</button>
  );
}

export default DeleteNoteButton;
