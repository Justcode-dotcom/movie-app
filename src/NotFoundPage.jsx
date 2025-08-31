import React from 'react'

function NotFoundPage() {
    const contentStyle = {
        display: 'flex',
        justifyContent:'center',
        alignItems: 'center',
    }
  return (
    <div style={contentStyle}>
      page is not found
      
    </div>
  )
}

export default NotFoundPage


//  const [test, setTest] = useState([])
  // state to hold the selected video's provider key (e.g. YouTube key)
  // const [videoKey, setVideoKey] = useState(null)
  // const [videoSite, setVideoSite] = useState(null)

  // async function Test() {
  //   const response = await fetch(
  //     `https://api.themoviedb.org/3/trending/movie/week?api_key=b67f6ac389c449bd9ddb7f3c72ea5d6f`
  //   )
  //   let data = await response.json()
  //   let results = data.results || []
  //   setTest(results)
  //   console.log('fetched results length:', results.length)
  // }

  // // fetch videos for a given movie id, pick first YouTube (or first available),
  // // store its key so the iframe overlay can play it.
  // async function fetchVideoById(movieId) {
  //   try {
  //     const res = await fetch(
  //       `https://api.themoviedb.org/3/movie/${encodeURIComponent(
  //         movieId
  //       )}/videos?api_key=b67f6ac389c449bd9ddb7f3c72ea5d6f&language=en-US`
  //     )
  //     if (!res.ok) throw new Error(`HTTP ${res.status}`)
  //     const payload = await res.json()
  //     const results = payload.results || []
  //     if (results.length === 0) {
  //       console.warn('No videos found for', movieId)
  //       return null
  //     }
  //     // prefer YouTube entries
  //     const youtube = results.find((r) => r.site && r.site.toLowerCase() === 'youtube')
  //     const chosen = youtube || results[0]
  //     setVideoKey(chosen.key)
  //     setVideoSite(chosen.site)
  //     console.log('video result for', movieId, chosen)
  //     return chosen
  //   } catch (err) {
  //     console.error('fetchVideoById error', err)
  //     return null
  //   }
  // }

  // useEffect(() => {
  //   Test()
  // }, [])

  // function closeVideo() {
  //   setVideoKey(null)
  //   setVideoSite(null)
  // }

  // return (
    // <div>
      {/* video overlay (appears on top of everything) */}
      {/* {videoKey && (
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
              aspectRatio: '16/9',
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
                left: 6,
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
      )} */}

      {/* images list */}
      {/* {test.map((movie) => (
        <img
          key={movie.id}
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className=""
          onClick={() => fetchVideoById(movie.id)}
          style={{ cursor: 'pointer', margin: 6, maxWidth: 150 }}
        />
      ))}
    </div>
  ) */}