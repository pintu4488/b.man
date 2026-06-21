import { useState } from 'react';
import { Link } from 'react-router-dom';
import Book from './book';
import './App.css';
function Header() {
  const [navbar, setNavbar] = useState('-200px');
  const menubarchange = () => {
    if (navbar == '-200px') {
      setNavbar('0px')
    } else {
      setNavbar('-200px')
    }
  }

  return (
    <>
      <section id='banner'><img id='logo' src="/scissor.png" alt="logo" />
        <div className="slider">
          <div className="sliders">
            <img src="c.jpeg" alt="" />
            <img src="a.jpeg" alt="" />
            <img src="b.jpeg" alt="" />
            <img src="d.jpeg" alt="" />
            <img src="bannerimg-1.jpeg" alt="" />
            <img src="d.jpeg" alt="" />
          </div>
          <div className="slider-filter">
            <div className='banner-text' >
              <h1>APNA SALON</h1>
              <p>Hair Cutting Salon</p>
              <div className='banner-btn'>
                <Link to="/Book" className='btn-book-now'><span></span>Book Now</Link>
                <Link to="/service" className='btn-book-now'><span></span>Our Services</Link>
              </div>
            </div>
          </div>
        </div>
        <a className='whatsapp' href="https://wa.me/9534049901?text=नमस्ते!%20मुझे%20आपके%20सैलून%20के%20बारे%20में%20जानना%20है।" target="_blank"><img src="w.png" alt="" /></a>
      </section>
     
</>

  )
}
export default Header;