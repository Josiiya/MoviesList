import Movies, { type Movie } from "./Movies.tsx";

const movies: Movie[] = [
  {
    id: 1,
    name: "Fast and Furious: Tokyo Drift",
    showRating: 4.3,
    genre: "Action, Crime, Thriller",
    showReleaseYear: 2006,
    description: "An American teen is sent to Tokyo and gets pulled into the underground drift-racing scene.",
    isShowing:false,
  },
  { id: 2, name: "Cars",
    showRating: 4.7,
    showReleaseYear: 2006,
    genre: "Animation, Adventure, Comedy",
    description: "A hot-shot race-car named Lightning McQueen gets waylaid in Radiator Springs, where he finds the true meaning of friendship and family.",
    isShowing:false,
  },
  { id: 3, name: "Avengers: Doomsday", 
    showRating: 4.1, 
    showReleaseYear: 2026,
    genre: "Action, Adventure, Sci-Fi",
    description: "The movie brings together heroes of three separate universes, whose paths crash as they confront a danger unlike any before. The crisis stems from the Multiverse itself becoming unstable, with universes on course to collide, while Doctor Doom has his own plan for dealing with it.", 
    isShowing:true
  },
    
];

function App() {
  return <Movies titleSite="Movie Favourites" favouritesDescription="Check out Josiah's picks!" movies={movies} />;
}

export default App;