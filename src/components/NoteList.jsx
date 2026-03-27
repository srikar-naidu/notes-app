import NoteCard from "./NoteCard";

function NoteList({ notes, setNotes }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} notes={notes} setNotes={setNotes} />
      ))}
    </div>
  );
}

export default NoteList;
