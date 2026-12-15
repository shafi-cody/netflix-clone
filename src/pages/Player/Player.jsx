import React, { useEffect, useState } from 'react'
import './Player.css'
import { useParams, useNavigate } from 'react-router-dom'
import back_arrow_icon from '../../assets/back_arrow_icon.png'

function Player() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [apiData, setApiData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    setLoading(true)
    setApiData(null)

    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
      }
    }

    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {

        const trailer = res.results?.find(
          video => video.type === 'Trailer' &&
                   video.site === 'YouTube'
        )

        setApiData(trailer || null)

      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))

  }, [id])

  return (
    <div className='player'>

      <img
        src={back_arrow_icon}
        alt='Back'
        onClick={() => navigate(-1)}
      />

      {loading ? (
        <h2>Loading...</h2>
      ) : apiData ? (
        <>
          <iframe
            width='90%'
            height='90%'
            src={`https://www.youtube.com/embed/${apiData.key}`}
            title='trailer'
            allowFullScreen
          ></iframe>

          <div className='player-info'>
            <p>{apiData.published_at.slice(0, 10)}</p>
            <p>{apiData.name}</p>
            <p>{apiData.type}</p>
          </div>
        </>
      ) : (
        <h2>Trailer not available</h2>
      )}

    </div>
  )
}

export default Player