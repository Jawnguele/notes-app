import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import NotePage from "./pages/NotePage.jsx";

export default function App() {
  const [notes, setNotes] = useState(() => JSON.parse(localStorage.getItem("notes")) ?? []);

  useEffect(() => {
    if (localStorage.getItem("notes")) return;
    fetch("/notes.json").then((res) => res.json()).then(setNotes);
  }, []);

  useEffect(() => {
    if (notes.length > 0) localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const togglePin = (id) =>
    setNotes((list) => list.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)));
  const deleteNote = (id) => setNotes((list) => list.filter((n) => n.id !== id));

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home notes={notes} onTogglePin={togglePin} onDelete={deleteNote} />} />
          <Route path="/note/:id" element={<NotePage notes={notes} />} />
        </Routes>
      </main>
    </>
  );
}
