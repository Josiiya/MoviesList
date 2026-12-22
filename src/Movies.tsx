export interface Movie {
  id: number;
  name: string;
  showRating: number;
  showReleaseYear: number;
  genre: string;
  description: string;
  isShowing: boolean;
}

type MovieCardProps = Omit<Movie, "id">;

interface MoviesProps {
  titleSite: string;
  favouritesDescription: string;
  movies: Movie[];
}

function MovieCard(props: MovieCardProps) {
  return (
    <div className="movies">
        <div className="movieTitle">
        <h3>{props.name}</h3>
        </div>
        <div className="movieDescription">
        <p>{props.showReleaseYear} · ✪ {props.showRating}</p>
        <p>Genre: {props.genre}</p>
        <p>{props.description}</p>
        </div>
        <div className="movieStatus">
        <p style={{ color: props.isShowing ? "green" : "red" }}>
          {props.isShowing ? "Now Showing" : "Not Showing"}
        </p>
        </div>
    </div>
  );
}

export default function Movies(props: MoviesProps) {
  return (
    <section className="movieSection">
        <div className="siteheader">
        <h2>{props.titleSite}</h2>
        <p>{props.favouritesDescription}</p>
        </div>
        <div className="movieGrid">
            {props.movies.map((movie) => (
            <MovieCard key={movie.id} name={movie.name} showRating={movie.showRating} showReleaseYear={movie.showReleaseYear} genre={movie.genre} description={movie.description} isShowing={movie.isShowing} />
            ))}
        </div>
    </section>
  );
}