const Note = ({ note, handleDelete }) => {
  return (
    <div className="bg-zinc-100 p-4 max-w-xs rounded-lg shadow-md">
      <h2 className="text-xl mb-2 text-purple-800/60">{note.title}</h2>
      <p className="font-light">{note.content}</p>
      <button onClick={() => handleDelete(note.id)}>X</button>
    </div>
  );
};

export default Note;
