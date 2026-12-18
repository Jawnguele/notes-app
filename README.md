# Notes App

A React app for writing, pinning, searching and editing notes. It talks to the `notes-api` server.

## Run it

1. Start `notes-api` (see its README).
2. `npm install`
3. Copy `.env.example` to `.env.local` and set `VITE_API_URL` to the server's address.
4. `npm run dev`

## Where things are

| Folder           | What is in it                                                                        |
| ---------------- | ------------------------------------------------------------------------------------ |
| `src/pages`      | One file per address: home, one note, edit, login                                    |
| `src/components` | Header, NoteCard, NoteForm, Field                                                    |
| `src/context`    | AuthContext (who is logged in) and NotesContext (the notes and every change to them) |
| `src/hooks`      | `useFetch`, for loading data with loading and error states                           |
| `src/api.js`     | The one place that knows the server address and adds the token                       |

Anyone can read notes. You must log in to add one, and only the owner sees Pin, Delete and Edit.

## Deployment

Live app: https://notes-app-omega-ochre.vercel.app
Live API: https://notes-api-kzur.onrender.com (free plan: the first request after 15 quiet minutes takes about a minute)

Vercel project settings: framework Vite, root directory left empty (the app is at the top of this repository), build command `npm run build`, output `dist`.

| Variable       | What to put in it                                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `VITE_API_URL` | The Render address of `notes-api`, with no slash at the end. Vite reads it at build time, so redeploy after changing it |

`vercel.json` sends every address to `index.html`, so refreshing `/note/<id>` works.

Checklist:

- [ ] `npm run build` passes, and `grep -r localhost src` finds nothing
- [ ] `CLIENT_URL` on Render is this app's exact address
- [ ] Register, log in, add a note, then refresh on `/note/<id>`, on a phone
- [ ] To try a preview deployment, add its address to `CLIENT_URL` after a comma

To roll back: Vercel, Deployments, the last good one, Promote to Production.

When it breaks, open `/health` on the API first. If it says `ok`, the problem is on this side: check the browser console and `VITE_API_URL`. If not, follow `RUNBOOK.md` in `notes-api`.

## Code style

`npm run format` tidies the code with Prettier. `npm run lint` looks for mistakes with ESLint. Run both before a commit.
