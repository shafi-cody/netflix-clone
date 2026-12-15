import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import { Link } from 'react-router-dom'

function TitleCards({ title, category }) {

  const [apiData, setApiData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const cardsRef = useRef()

  useEffect(() => {

    setLoading(true)
    setError('')

    const controller = new AbortController()

    const options = {
      method: 'GET',
      signal: controller.signal,
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
      }
    }

    fetch(
      `https://api.themoviedb.org/3/movie/${category || 'now_playing'}?language=en-US&page=1`,
      options
    )
      .then(res => {
        if (!res.ok) {
          throw new Error(`API Error: ${res.status}`)
        }
        return res.json()
      })
      .then(res => {
        setApiData(res.results || [])
        setLoading(false)
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => controller.abort()

  }, [category])

  useEffect(() => {

    const cards = cardsRef.current

    const handleWheel = (event) => {

      const canScrollRight =
        cards.scrollLeft + cards.clientWidth < cards.scrollWidth - 1

      const canScrollLeft = cards.scrollLeft > 0

      if (
        (event.deltaY > 0 && canScrollRight) ||
        (event.deltaY < 0 && canScrollLeft)
      ) {
        event.preventDefault()
        cards.scrollLeft += event.deltaY
      }

    }

    cards.addEventListener('wheel', handleWheel, {
      passive: false
    })

    return () => {
      cards.removeEventListener('wheel', handleWheel)
    }

  }, [])

  return (
    <div className='title-cards'>

      <h2>{title || 'Popular on Netflix'}</h2>

      {loading && <p>Loading movies...</p>}

      {error && <p>{error}</p>}

      <div className='card-list' ref={cardsRef}>

        {!loading && !error && apiData.map((card) => (

          <Link
            className='card'
            key={card.id}
            to={`/player/${card.id}`}
          >

            {card.backdrop_path || card.poster_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w500${card.backdrop_path || card.poster_path}`}
                alt={card.title}
                loading='lazy'
              />
            ) : (
              <div className='no-image'>No Image</div>
            )}

            <p>{card.title}</p>

          </Link>

        ))}

      </div>
    </div>
  )
}

export default TitleCards