import React, { useEffect, useRef, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import { logout } from '../../firebase'

function Navbar() {

  const navRef = useRef()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY >= 80) {
        navRef.current.classList.add('nav-dark')
      } else {
        navRef.current.classList.remove('nav-dark')
      }

    }

    handleScroll()

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }

  }, [])

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className='navbar' ref={navRef}>

      <div className='navbar_left'>

        <img src={logo} alt='Netflix' />

        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Language</li>
        </ul>

      </div>

      <div className='navbar_right'>

        <img src={search_icon} alt='Search' className='icons' />

        <p>Children</p>

        <img src={bell_icon} alt='Notifications' className='icons' />

        <div className='navbar-profile'>

          <button
            className='profile-button'
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label='Profile menu'
            aria-expanded={menuOpen}
          >
            <img src={profile_img} alt='' className='profile' />
            <img src={caret_icon} alt='' />
          </button>

          <div className={`dropdown ${menuOpen ? 'show' : ''}`}>

            <button onClick={handleLogout}>
              Sign Out of Netflix
            </button>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Navbar