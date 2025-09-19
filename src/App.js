import React from "react";
import './App.css';
import AppHeader from "./components/AppHeader";
import Sidebar from "./components/Sidebar";
import Greeting from "./components/Greeting";
import StaticCard from "./components/StaticCard";
import NotesGrid from "./components/NotesGrid";
import CreateNoteButton from "./components/CreateNoteButton";
import Profile from "./components/Profile";
import About from "./components/About";

function App() {
  return (
    <div>
      {/* Add the custom header at the very top! */}
      <AppHeader />

      <div style={{ display: "flex", minHeight: "100vh" }}>
        {/* --- Daisy's Sidebar --- */}
        <div><h2>Sidebar</h2></div>
        <Sidebar />

        {/* --- Main Content --- */}
        <main style={{ flex: 1, padding: "2rem" }}>
          <h2>Main Content</h2>
          
          {/* --- Raven's Greeting --- */}
          <h2>Greeting</h2> 
          <Greeting username="Marvel" />

          {/* --- Static Cards Section (Raven) --- */}
          <h2>Static Cards</h2>
          <div style={{ display: "flex", gap: "2rem", marginBottom: "2rem" }}>
            <StaticCard color="#d6d1d8" title="Static Card 1" />
            <StaticCard color="#e1eaf0" title="Static Card 2" />
          </div>

          {/* --- Create Note Button (Josiah) --- */}
          <h2>Create Note Button</h2> 
          <CreateNoteButton />

          {/* --- Notes Grid (Wendy) --- */}
          <h2>Notes Grid</h2>
          <NotesGrid />

          {/* --- Profile (Static test, can be toggled later) --- */}
          <h2>Profile</h2> 
          <Profile user={{ name: "Marvel", email: "marvel@example.com" }} />

          {/* --- About (static section) --- */}
          <h2>About</h2>
          <About />
        </main>
      </div>
    </div>
  );
}

export default App;