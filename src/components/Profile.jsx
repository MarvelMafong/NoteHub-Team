// Static display of user info from registration (name, email), no editing yet.
// Triggered from the sidebar's 'Profile' link. Use form styling consistent with app's theme.
// Just modify it and style it well to look nice. Its just an icon that when clicked shows this profile info.
import React from "react";

function Profile({ user }) {
  return (
    <div style={{  }}>
      <h2>Profile</h2>
      <p>Name: {user?.name}</p>
      <p>Email: {user?.email}</p>
      {/* Edit button for future expansion */}
      <button disabled>Edit</button>
    </div>
  );
}

export default Profile;
