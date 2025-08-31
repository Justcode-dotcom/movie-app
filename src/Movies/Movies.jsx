import React, { useState, useEffect } from 'react';
import { UploadOutlined, UserOutlined, VideoCameraOutlined } from '@ant-design/icons';
import { Layout, Menu, theme, Carousel } from 'antd';
import './Movies.css';
import Rows from '../Rows/Row';
import CategoryBtns from '../CategoryBtns';
const { Header, Content, Footer } = Layout;
const HEADER_HEIGHT = 64;

const navIcons = [UserOutlined, VideoCameraOutlined, UploadOutlined, UserOutlined];

const Hero = () => {
  const [movies, setMovies] = useState([])
  const [tvShows, setTvShows] = useState([])
  const [videoKey, setVideoKey] = useState(null)
  const [videoSite, setVideoSite] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  async function heroImageLoader() {
    const response = await fetch(
      `https://api.themoviedb.org/3/trending/movie/week?api_key=b67f6ac389c449bd9ddb7f3c72ea5d6f`
    )
    let movieData = await response.json()
    let movieImage = movieData.results.slice(0, 3)
    const tvResponse = await fetch(
      `https://api.themoviedb.org/3/trending/tv/week?api_key=b67f6ac389c449bd9ddb7f3c72ea5d6f`
    )
    let tvData = await tvResponse.json()
    let tvImage = tvData.results.slice(0, 3)
    setMovies(movieImage)
    setTvShows(tvImage)
  }

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken()

  useEffect(() => {
    heroImageLoader()
  }, [])

  // Fetch video by movie/TV show ID
  async function fetchVideoById(itemId, isTvShow = false) {
    if (isLoading) return;
    
    setIsLoading(true);
    try {
      const mediaType = isTvShow ? 'tv' : 'movie';
      const res = await fetch(
        `https://api.themoviedb.org/3/${mediaType}/${encodeURIComponent(
          itemId
        )}/videos?api_key=b67f6ac389c449bd9ddb7f3c72ea5d6f&language=en-US`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      const results = payload.results || [];
      
      if (results.length === 0) {
        console.warn('No videos found for', itemId);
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

  const movieGenreLookup = {
    28: 'Action',
    12: 'Adventure',
    16: 'Animation',
    35: 'Comedy',
    80: 'Crime',
    99: 'Documentary',
    18: 'Drama',
    10751: 'Family',
    14: 'Fantasy',
    36: 'History',
    27: 'Horror',
    10402: 'Music',
    9648: 'Mystery',
    10749: 'Romance',
    878: 'Science Fiction',
    10770: 'TV Movie',
    53: 'Thriller',
    10752: 'War',
    37: 'Western',
  }
  const tvGenreLookup = {
    10759: 'Action & Adventure',
    16: 'Animation',
    35: 'Comedy',
    80: 'Crime',
    99: 'Documentary',
    18: 'Drama',
    10751: 'Family',
    10762: 'Kids',
    9648: 'Mystery',
    10763: 'News',
    10764: 'Reality',
    10765: 'Sci-Fi & Fantasy',
    10766: 'Soap',
    10767: 'Talk',
    10768: 'War & Politics',
    37: 'Western',
  }

  return (
    <Layout>
      <Layout
        style={{
          marginTop: HEADER_HEIGHT - 42,
          transition: 'margin-left 0.2s',
        }}
      >
        <Content style={{ padding: 0, background: 'linear-gradient(to left, hsla(0, 0%, 0%, 1.00), rgb(0,0,0))' }}>
          <div
            style={{
              minHeight: 660,
              backgroundColor: 'black',
              padding: 0,
              margin: '0 auto',
              maxWidth: '1330px',
            }}
          >
            <Carousel className="hero-carousel" autoplay autoplaySpeed={5000} arrows style={{ width: '100%', margin: 0 }}>
              {movies.map((movie) => (
                <div key={movie.id} style={{ position: 'relative', padding: 0, cursor: 'pointer' }}>
                  <img 
                    className="hero-img" 
                    src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} 
                    alt={movie.title} 
                    onClick={() => fetchVideoById(movie.id, false)}
                  />
                  <div className="info-box">
                    <h2 className="info-title">{movie.title.length > 20 ? movie.title.slice(0, 20) + '...' : movie.title}</h2>
                    <div style={{ fontSize: '0.8rem', margin: '0' }}>
                      {movie.genre_ids && movie.genre_ids.length > 0 ? `${movie.genre_ids.map((id) => movieGenreLookup[id])}` : 'Action, Thriller'}
                    </div>
                  </div>
                </div>
              ))}
              {tvShows.map((tvShow) => (
                <div key={tvShow.id} style={{ position: 'relative', minWidth: '100%', cursor: 'pointer' }}>
                  <img 
                    className="hero-img" 
                    src={`https://image.tmdb.org/t/p/w500${tvShow.backdrop_path}`} 
                    alt={tvShow.title} 
                    onClick={() => fetchVideoById(tvShow.id, true)}
                  />
                  <div className="info-box">
                    <h2 className="info-title">{tvShow.name.length > 20 ? tvShow.name.slice(0, 20) + '...' : tvShow.name}</h2>
                    <div style={{ fontSize: '0.8rem', margin: '0' }}>{tvShow.genre_ids && tvShow.genre_ids.length > 0 ? `${tvShow.genre_ids.map((id) => tvGenreLookup[id])}` : 'Action, Thriller'}</div>
                  </div>
                </div>
              ))}
            </Carousel>
            
            {/* Video Modal for Hero Images */}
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
                    height: 'min(562px, 50.6vw)',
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

            <CategoryBtns/>
            <Rows url="https://api.themoviedb.org/3/discover/movie?api_key=b67f6ac389c449bd9ddb7f3c72ea5d6f&sort_by=release_date.desc" title="Trending" />
            <Rows title="Action" id="28" />
            <Rows title="Comedy" id="35" />
            <Rows title="Drama" id="18" />
            <Rows title="Family" id="10751" />
            <Rows title="Adventure" id="12" />
            <Rows title="Animation" id="16" />
            <Rows title="Documentary" id="99" />
            <Rows title="Horror" id="27" />
            <Rows title="Western" id="37" />
            <Rows title="Science Fiction" id="878" />
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}
export default Hero;