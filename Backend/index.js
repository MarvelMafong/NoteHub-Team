// index.js (Backend)

const express = require("express");
const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Check env variables
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
  throw new Error("Missing SUPABASE_URL or SUPABASE_ANON_KEY in .env file");
}

// Create Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// ---------- Routes ----------

// Health check
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

// Get all notes
app.get("/api/notes", async (req, res) => {
  try {
    const { data, error } = await supabase.from("notes").select("*");
    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error("GET /api/notes error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// Get single note
app.get("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error(`GET /api/notes/${req.params.id} error:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

// Create a note
app.post("/api/notes", async (req, res) => {
  try {
    const { title, content } = req.body;
    const { data, error } = await supabase
      .from("notes")
      .insert([{ title, content }])
      .select();

    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (err) {
    console.error("POST /api/notes error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// Update a note
app.put("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const { data, error } = await supabase
      .from("notes")
      .update({ title, content })
      .eq("id", id)
      .select();

    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    console.error(`PUT /api/notes/${req.params.id} error:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

// Delete a note
app.delete("/api/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase.from("notes").delete().eq("id", id);
    if (error) throw error;

    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    console.error(`DELETE /api/notes/${req.params.id} error:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

// ---------- Start Server ----------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
