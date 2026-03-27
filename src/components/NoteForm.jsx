import { useState } from "react";

function NoteForm({ notes, setNotes }) {
  const [text, setText] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;

    const newNote = {
      id: Date.now(),
      text,
      description,
    };

    setNotes([newNote, ...notes]);
    setText("");
    setDescription("");
  };

  return (
    <div className="flex flex-col gap-3 mb-6 border-4 border-black p-4 bg-green-100 shadow-[6px_6px_0px_black]">
  
  <input
    className="p-2 border-2 border-black"
    type="text"
    placeholder="TITLE"
    value={text}
    onChange={(e) => setText(e.target.value)}
  />

  <input
    className="p-2 border-2 border-black"
    type="text"
    placeholder="DESCRIPTION"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />

  <button
    onClick={handleAdd}
    className="bg-blue-300 border-2 border-black p-2 font-bold shadow-[4px_4px_0px_black] active:translate-x-1 active:translate-y-1 active:shadow-none"
  >
    ADD NOTE
  </button>
</div>

  );
}

export default NoteForm;
