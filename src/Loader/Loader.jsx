import React from 'react'
import './Loader.css'

function Loader() {
  return (
    <div className='loader-container' role='status' aria-label='Loading'>
      <div className='loader'></div>
    </div>
  )
}

export default Loader