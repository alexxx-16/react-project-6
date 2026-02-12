import { useEffect, useState } from "react";
import Note from "./components/Note";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchNotes = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/notes");
      setNotes(await res.json());
      console.log(notes);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const submitNote = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5001/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    setContent("");
    setTitle("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    setNotes(notes.filter((note) => note.id != id));
    await fetch(`http://localhost:5001/api/notes/${id}`, { method: "DELETE" });
  };

  return (
    <div className="bg-zinc-200 w-full min-h-screen">
      <header className="px-4 py-3 bg-purple-300 text-3xl text-zinc-50 font-semibold">
        Noted
      </header>

      <main className="flex w-full p-6 justify-start items-start flex-wrap gap-6">
        <section className="flex p-6 bg-zinc-100 rounded-lg shadow-md">
          <form
            className="flex flex-col justify-center items-center gap-4"
            onSubmit={submitNote}
          >
            <input
              type="text"
              className="w-full outline-none text-lg rounded-md py-1 px-2 ring-2 ring-purple-300 font-light"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              rows={4}
              className="w-full outline-none rounded-md py-1 px-2 ring-2 ring-purple-300 font-light"
              placeholder="Type you content here"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <button className="text-lg bg-purple-200 rounded-md py-1 px-3">
              Submit
            </button>
          </form>
        </section>
        {notes.map((note) => (
          <Note key={note.id} note={note} handleDelete={deleteNote} />
        ))}
      </main>
    </div>
  );
};

export default App;
