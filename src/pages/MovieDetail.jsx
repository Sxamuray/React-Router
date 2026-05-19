import { Link, useParams } from 'react-router-dom'
import { getMovieById } from '../data/movies'

function MovieDetail() {
  const { id } = useParams()
  const movie = getMovieById(id)

  if (!movie) {
    return (
      <main className="page">
        <p>Movie not found.</p>
        <Link to="/" className="back-link">
          ← Back to home
        </Link>
      </main>
    )
  }

  return (
    <main className="page movie-detail">
      <Link to="/" className="back-link">
        ← Back to home
      </Link>

      <article className="movie-detail__content">
        <img
          src={movie.poster}
          alt={movie.title}
          className="movie-detail__poster"
        />
        <div className="movie-detail__text">
          <h1>{movie.title}</h1>
          <p className="movie-detail__year">{movie.year}</p>
          <p className="movie-detail__description">{movie.description}</p>
        </div>
      </article>

      <section className="movie-detail__trailer">
        <h2>Trailer</h2>
        <div className="trailer-wrapper">
          <iframe
            src={movie.trailer}
            title={`${movie.title} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>
    </main>
  )
}

export default MovieDetail
