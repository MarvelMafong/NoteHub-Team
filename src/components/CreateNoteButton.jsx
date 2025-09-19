// Josiah's file.
// Top 'Create Note' button (replacing 'Create Class' from template).
// Opens CreateNoteModal when clicked. Button color: #7e979e (sidebar theme).
// Please stle it nicely.This is just a guide.
import React from "react";

function CreateNoteButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "black",
        color: "#fff",
        padding: "0.5em 1.5em",
        borderRadius: "50px",
        border: "none",
        fontSize: "1em"
      }}
    >
      Create Note
    </button>
  );
}

export default CreateNoteButton;
