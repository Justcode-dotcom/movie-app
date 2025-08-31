import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './MoviesList.css'

const API_KEY = "b67f6ac389c449bd9ddb7f3c72ea5d6f"

const genreLookup = {
  28: "Action",
  35: "Comedy",
  18: "Drama",
  27: "Horror",
  878: "Sci-Fi",
  10749: "Romance",
  16: "Animation",
  12: "Adventure",
  80: "Crime",
  14: "Fantasy",
  99: "Documentary"
}

function MoviesList() {
  const [movies, setMovies] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [videoKey, setVideoKey] = useState(null)
  const [videoSite, setVideoSite] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const useQuery = () => new URLSearchParams(useLocation().search)
  const query = useQuery()
  const genreId = query.get("genre")

  // fetch movies (trending, genre, or search)
  async function fetchMovies(url) {
    try {
      const response = await fetch(url)
      const data = await response.json()
      setMovies(data.results || [])
    } catch (err) {
      console.error("Failed fetching movies:", err)
    }
  }

  // initial / genre-based fetch
  useEffect(() => {
    if (genreId) {
      fetchMovies(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`)
    } else {
      fetchMovies(`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`)
    }
  }, [genreId])

  // handle search submission
  const handleSearch = async (e) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      fetchMovies(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}`)
      setSearchTerm("")
    }
  }

  // Fetch video by movie ID
  async function fetchVideoById(movieId) {
    if (isLoading) return; // Prevent multiple calls
    
    setIsLoading(true);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${encodeURIComponent(
          movieId
        )}/videos?api_key=${API_KEY}&language=en-US`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      const results = payload.results || [];
      
      if (results.length === 0) {
        // console.warn('No videos found for', movieId);
        alert('sorry, we couldn\'t find any videos for this movie.');
        setIsLoading(false);
        return;
      }
      
      // Prefer YouTube entries
      const youtube = results.find((r) => r.site && r.site.toLowerCase() === 'youtube');
      const chosen = youtube || results[0];
      
      setVideoKey(chosen.key);
      setVideoSite(chosen.site);
      setIsLoading(false);
    } catch (err) {
      console.error('fetchVideoById error', err);
      setIsLoading(false);
    }
  }

  function closeVideo() {
    setVideoKey(null);
    setVideoSite(null);
  }

  return (
    <>
      <header>
        <h1>
          {genreId
            ? `${genreLookup[genreId] || "All"} Movies`
            : "What's on your mind?"}
        </h1>

        {/* search input */}
        <input 
          type="text"
          className='search'
          placeholder='Search movies...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleSearch}
          style={{marginTop: '10px'}}
        />
      </header>

      <div className='container'>
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div key={movie.id}>
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                style={{ cursor: 'pointer' }}
                onClick={() => fetchVideoById(movie.id)}
              />
              <p className='test'>{movie.vote_average.toFixed(1)}</p>
              <p
                style={{
                  fontSize: '16px',
                  fontWeight: 600,
                  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                  color: '#fff',
                  maxWidth: 100,
                  marginTop: '-20px',
                  marginBottom: '10px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
                className='movie-name'
              >
                {movie.title || movie.name}
              </p>
            </div>
          ))
        ) : (
          <p style={{ color: "#aaa" }}>No movies found.</p>
        )}
      </div>
      
      {/* Video Modal */}
      {videoKey && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeVideo}
          style={{
            position: 'fixed',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.7)',
            zIndex: 9999,
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: 'min(1000px, 90vw)',
              height: 'min(562px, 50.6vw)', // 16:9 aspect ratio
              background: '#000',
              boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
            }}
          >
            <button
              onClick={closeVideo}
              aria-label="Close video"
              style={{
                position: 'absolute',
                top: 6,
                right: 6,
                zIndex: 2,
                background: 'rgba(0,0,0,0.6)',
                color: '#fff',
                border: 'none',
                width: 36,
                height: 36,
                borderRadius: 18,
                cursor: 'pointer',
                fontSize: 18,
                lineHeight: '36px',
              }}
            >
              X
            </button>

            <iframe
              title="movie video"
              src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0`}
              width="100%"
              height="100%"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ display: 'block' }}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default MoviesList