import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) setNotes(savedNotes);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div className="min-h-screen bg-green-300 p-6">
  <h1 className="text-5xl font-black text-center mb-8 border-4 border-black p-4 bg-green-100 shadow-[6px_6px_0px_black]">
    📝 NOTES APP
  </h1>

  <NoteForm notes={notes} setNotes={setNotes} />
  <NoteList notes={notes} setNotes={setNotes} />
</div>

  );
}

export default App;
