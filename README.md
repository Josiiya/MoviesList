# Movie Favourites

A small React app that shows a list of favourite movies as cards. Each card has the movie's title, release year, rating, genre, a short description and whether it's showing in cinemas now.

Built with React 19 and Vite.

## Getting started

You need [Node.js](https://nodejs.org/) installed.

```bash
npm install
npm run dev
```

Then open the local URL Vite prints, usually http://localhost:5173.

## Scripts

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload    |
| `npm run build`   | Build the app for production in `dist/` |
| `npm run preview` | Preview the production build locally    |
| `npm run lint`    | Check the code with Oxlint              |

## Project structure

```
src/
├── main.tsx      # Entry point, renders <App />
├── App.tsx       # Holds the movie list and passes it to <Movies />
├── Movies.tsx    # Movies section and MovieCard component
└── index.css     # Styles for the page, grid and cards
```

## Adding a movie

Add an object to the `movies` array in `src/App.tsx`:

```js
{
  id: 4,                       // must be unique
  name: "Movie Title",
  showRating: 4.5,
  showReleaseYear: 2024,
  genre: "Drama, Comedy",
  description: "A short summary of the movie.",
  isShowing: false,            // true shows "Now Showing" in green
},
```