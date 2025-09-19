// Gilbert's file.
// Modal/form for editing note content; can only edit notes for current user.
// Should update the note in NotesGrid on save. Modal bg: #fcfbfb.
import React from "react";

function EditNoteModal({ note, onSubmit, onClose }) {
  return (
    <div style={{ background: "#fcfbfb", padding: "2rem", borderRadius: "15px" }}>
      <h2>Edit</h2>
      <form onSubmit={onSubmit}>
        <input defaultValue={note.title} required /><br />
        <textarea defaultValue={note.content} required /><br />
        <button type="submit">Save</button>
        <button onClick={onClose} type="button">Cancel</button>
      </form>
    </div>
  );
}

export default EditNoteModal;
