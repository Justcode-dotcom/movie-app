import React, { useState, useEffect, useRef } from 'react';
import './Row.css';

function Rows(props) {
  const [movies, setMovies] = useState([]);
  const rowRef = useRef(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [videoKey, setVideoKey] = useState(null);
  const [videoSite, setVideoSite] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function loadRowImages() {
      let data = [];
      if (props.url) {
        const trendingResponse = await fetch(props.url);
        let trendingData = await trendingResponse.json();
        data = trendingData.results || [];
      } else if (props.id) {
        const genresResponse = await fetch(
          `https://api.themoviedb.org/3/discover/movie?api_key=b67f6ac389c449bd9ddb7f3c72ea5d6f&with_genres=${props.id}`
        );
        let genresData = await genresResponse.json();
        data = genresData.results || [];
      }
      setMovies(data);
    }
    loadRowImages();
  }, [props.url, props.id]);

  // Mouse events for drag scroll
  const handleMouseDown = (e) => {
    setIsDown(true);
    setStartX(e.pageX - rowRef.current.offsetLeft);
    setScrollLeft(rowRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDown(false);
  };

  const handleMouseUp = () => {
    setIsDown(false);
  };

  const handleMouseMove = (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - rowRef.current.offsetLeft;
    const walk = (x - startX) * 2; // scroll-fast
    rowRef.current.scrollLeft = scrollLeft - walk;
  };

  // Touch events for mobile
  const handleTouchStart = (e) => {
    setIsDown(true);
    setStartX(e.touches[0].pageX - rowRef.current.offsetLeft);
    setScrollLeft(rowRef.current.scrollLeft);
  };

  const handleTouchEnd = () => {
    setIsDown(false);
  };

  const handleTouchMove = (e) => {
    if (!isDown) return;
    const x = e.touches[0].pageX - rowRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    rowRef.current.scrollLeft = scrollLeft - walk;
  };

  // Fetch video by movie ID
  async function fetchVideoById(movieId) {
    if (isLoading) return; // Prevent multiple calls
    
    setIsLoading(true);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${encodeURIComponent(
          movieId
        )}/videos?api_key=b67f6ac389c449bd9ddb7f3c72ea5d6f&language=en-US`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      const results = payload.results || [];
      
      if (results.length === 0) {
        console.warn('No videos found for', movieId);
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
      <p className='row-title'>{props.title}</p>
      <div
        className='rows'
        ref={rowRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchMove={handleTouchMove}
        style={{ cursor: isDown ? 'grabbing' : 'grab' }}
      >
        {movies.map((movie) =>
          movie.poster_path ? (
            <div key={movie.id} className='row'>
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className='row-img'
                onClick={() => fetchVideoById(movie.id)}
              />
              <p style={{ 
                fontSize: '0.8rem', 
                color: '#ccc', 
                margin: '6px 0 0 0', 
                textAlign: 'center', 
                maxWidth: 110, 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap' 
              }}>
                {movie.title || movie.name}
              </p>
            </div>
          ) : null 
        )} 
      </div>
      
      {/* Video Modal - Rendered once outside the movie loop */}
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
  );
}

export default Rows;