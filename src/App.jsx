import { Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import EditNote from "./pages/EditNote.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import NotePage from "./pages/NotePage.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/note/:id" element={<NotePage />} />
          <Route path="/note/:id/edit" element={<EditNote />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </>
  );
}
