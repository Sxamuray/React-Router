export const movies = [
  {
    id: 1,
    title: 'Inception',
    year: 2010,
    poster:
      'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
    description:
      'A skilled thief who steals corporate secrets through dream-sharing technology is offered a chance to have his criminal record erased if he can plant an idea in a CEO\'s mind.',
    trailer: 'https://www.youtube.com/embed/YoHD9XEInc0',
  },
  {
    id: 2,
    title: 'The Dark Knight',
    year: 2008,
    poster:
      'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    description:
      'Batman raises the stakes in his war on crime with the help of Lieutenant Jim Gordon and District Attorney Harvey Dent, while the Joker unleashes chaos on Gotham.',
    trailer: 'https://www.youtube.com/embed/EXeTwQWrcwY',
  },
  {
    id: 3,
    title: 'Interstellar',
    year: 2014,
    poster:
      'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    description:
      'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival as Earth becomes uninhabitable.',
    trailer: 'https://www.youtube.com/embed/zSWdZVtXT7E',
  },
  {
    id: 4,
    title: 'Parasite',
    year: 2019,
    poster:
      'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    description:
      'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    trailer: 'https://www.youtube.com/embed/5xH0HfJHsaY',
  },
  {
    id: 5,
    title: 'Avengers: Endgame',
    year: 2019,
    poster:
      'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    description:
      'After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos\'s actions and restore balance to the universe.',
    trailer: 'https://www.youtube.com/embed/TcMBFSGVi1c',
  },
  {
    id: 6,
    title: 'Spider-Man: Into the Spider-Verse',
    year: 2018,
    poster: '/posters/spider-verse.jpg',
    description:
      'Teen Miles Morales becomes Spider-Man of his universe and must team up with other Spider-People from parallel dimensions to save every reality.',
    trailer: 'https://www.youtube.com/embed/g4Hbz2jLxvQ',
  },
]

export function getMovieById(id) {
  return movies.find((movie) => movie.id === Number(id))
}
