import React from "react"
import { Link } from "react-router-dom"

const genres = [
    {id: '', name: "All"},
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 27, name: "Horror" },
  { id: 878, name: "Sci-Fi" },
  { id: 10751, name: 'Family' },
  { id: 16, name: "Animation" },
  { id: 12, name: "Adventure" },
  { id: 80, name: "Crime" },
  { id: 14, name: "Fantasy" },
  { id: 99, name: "Documentary" }
]

export default function CategoryBtn() {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        overflowX: "auto",
        whiteSpace: "nowrap",
        padding: "10px",
      }}
    >
      {genres.map((g) => (
        <Link
          key={g.id}
          to={`/allMovies?genre=${g.id}`}
          style={{ textDecoration: "none" }}
        >
          <button
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "1px solid #555",
              background: "#111",
              color: "#fff",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            {g.name}
          </button>
        </Link>
      ))}
    </div>
  )
}
