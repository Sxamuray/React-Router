import { movies } from '../data/movies'
import MovieCard from '../components/MovieCard'

function Home() {
  return (
    <main className="page">
      <header className="page-header">
        <h1>Movie Collection</h1>
        <p>Click a movie to see its description and trailer.</p>
      </header>
      <section className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </section>
    </main>
  )
}

export default Home
