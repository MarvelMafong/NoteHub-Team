// Raven's file.
// Represents one static card (top of dashboard, just below greeting).
// Cards use #d6d1d8 (left) and #e1eaf0 (right) as backgrounds. They are gradients. You can still style as you please but for uniformity, replicating exactly is good.
// No interactivity. for visual design only.
// i have created it for you though... you can modify it to look nice
import React from "react";

function StaticCard({ color, title }) {
  return (
    <div style={{ background: color, padding: "1.5rem", borderRadius: "18px", margin: "0.5rem" }}>
      {/* Placeholder content */}
      <h3>{title}</h3>
      <p>Static card details here… Please increase the width and height to match what is in the template. This was just so you know where you are working</p>
    </div>
  );
}

export default StaticCard;
