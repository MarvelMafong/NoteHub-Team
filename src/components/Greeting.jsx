// Raven's file.
// Displays greeting: "Hi, [username]", from the Registration and login credentials Marvel worked with.
// To fetch user's name, connect to user profile data.
// It displays at the top of dashboard beside sidebar. where you see, Hi Marvel, its supposed to get the username from the authenticated user.
import React from "react";

function Greeting({ username }) {
  return <h1 style={{ color: "#1c2225ff" }}>Hi, {username}!</h1>;
}

export default Greeting;
