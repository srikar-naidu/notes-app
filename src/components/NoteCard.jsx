const colors = [
  "bg-yellow-300",
  "bg-green-400",
  "bg-blue-400",
  "bg-orange-400",
  "bg-purple-400",
];

function NoteCard({ note, notes, setNotes }) {
  const handleDelete = () => {
    setNotes(notes.filter((n) => n.id !== note.id));
  };

  const color = colors[note.id % colors.length];

  return (
    <div
      className={`${color} border-4 border-black p-4 
      shadow-[6px_6px_0px_black] 
      transition-all duration-150 
      hover:translate-x-1 hover:translate-y-1 hover:shadow-none`}
    >
      <p className="font-black text-lg">{note.text}</p>

      <p className="text-sm mt-2">{note.description}</p>

      <button
        onClick={handleDelete}
        className="mt-4 bg-red-400 border-2 border-black px-2 py-1 font-bold shadow-[3px_3px_0px_black] active:translate-x-1 active:translate-y-1 active:shadow-none"
      >
        DELETE
      </button>
    </div>
  );
}

export default NoteCard;