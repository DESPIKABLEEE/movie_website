import React, { useState, useEffect } from 'react'
import Movie from './movie'
import "./felsanimain.css"

function Felsanimain() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMovies()
  }, [])

  const fetchMovies = async () => {
    try {
      const API_KEY = 'c4790bef'
      
      // Lista popularnih filmova (IMDb ID-jevi)
      const movieIds = [
        'tt0468569', // The Dark Knight
        'tt1375666', // Inception
        'tt0816692', // Interstellar
        'tt0133093', // The Matrix
        'tt0109830', // Forrest Gump
        'tt0110912', // Pulp Fiction
        'tt0137523', // Fight Club
        'tt0120737', // The Lord of the Rings
        'tt0038650', // It's a Wonderful Life
        'tt0167260', // The Lord of the Rings: The Return of the King
        'tt0172495', // Gladiator
        'tt0120689', // The Green Mile
        'tt0407887', // The Departed
        'tt0848228', // The Avengers
        'tt0114369', // Se7en
        'tt0245429', // Spirited Away
        'tt0114814', // The Shawshank Redemption
        'tt0120586', // American History X
      ]
      
      const moviePromises = movieIds.map(id => 
        fetch(`http://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`)
          .then(response => response.json())
      )
      
      const moviesData = await Promise.all(moviePromises)
      
      const formattedMovies = moviesData
        .filter(movie => movie.Response === 'True') // Filtriramo samo uspešne odgovore
        .map(movie => ({
          id: movie.imdbID,
          title: movie.Title,
          year: parseInt(movie.Year),
          duration: parseInt(movie.Runtime) || 120, // Uzimamo minute ili default 120
          image: movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.jpg',
          quality: 'HD'
        }))
      
      setMovies(formattedMovies)
      setLoading(false)
    } catch (error) {
      console.error('Greška pri učitavanju filmova:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="main_content">Učitavam filmove...</div>
  }

  return (
    <div className="main_content">
      {movies.map(movie => (
        <Movie 
          key={movie.id}
          title={movie.title}
          year={movie.year}
          duration={movie.duration}
          image={movie.image}
          quality={movie.quality}
        />
      ))}
    </div>
  )
}

export default Felsanimain