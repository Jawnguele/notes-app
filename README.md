# Notes App

A React app for writing, pinning, searching and editing notes. It talks to the `notes-api` server.

## Run it

1. Start `notes-api` (see its README).
2. `npm install`
3. Copy `.env.example` to `.env.local` and set `VITE_API_URL` to the server's address.
4. `npm run dev`

## Where things are

| Folder | What is in it |
|---|---|
| `src/pages` | One file per address: home, one note, edit, login |
| `src/components` | Header, NoteCard, NoteForm, Field |
| `src/context` | AuthContext (who is logged in) and NotesContext (the notes and every change to them) |
| `src/hooks` | `useFetch`, for loading data with loading and error states |
| `src/api.js` | The one place that knows the server address and adds the token |

Anyone can read notes. You must log in to add one, and only the owner sees Pin, Delete and Edit.
