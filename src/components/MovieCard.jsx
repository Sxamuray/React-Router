import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <img src={movie.poster} alt={movie.title} className="movie-card__poster" />
      <div className="movie-card__info">
        <h2 className="movie-card__title">{movie.title}</h2>
        <p className="movie-card__year">{movie.year}</p>
      </div>
    </Link>
  )
}

export default MovieCard
