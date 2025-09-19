// Josiah's file.
// Modal/form for adding a new note; links note to logged-in user.
// After submit, closes modal and updates NotesGrid. Modal bg: #fcfbfb. You can make it a forfm if you prefer.
import React from "react";

function CreateNoteModal({ onSubmit, onClose }) {
  return (
    <div style={{ background: "#fcfbfb", padding: "2rem", borderRadius: "15px" }}>
      <h2>New Note</h2>
      <form onSubmit={onSubmit}>
        <input placeholder="Title" required /><br />
        <textarea placeholder="Content..." required /><br />
        <button type="submit">Save</button>
        <button onClick={onClose} type="button">Cancel</button>
      </form>
    </div>
  );
}

export default CreateNoteModal;
