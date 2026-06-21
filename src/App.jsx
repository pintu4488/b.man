import { useState } from 'react';
import { Routes, Router, Route, Link } from 'react-router-dom';
import 'tailwindcss';
import './App.css';
import Waitlist from './Waitinglist';
import Footer_mob from './Footer-mob';
import Footer from './Footer';
import Home from './Home';
import Services from './services';
import Contact from './contactus';
import About from './about';
import Header from './Manheader';
import Book from './book';
import Form from './form';
import AdminButton from './adminpainal';

function App() {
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
     
     <Footer_mob/>  
    

       <div className="navigation" style={{ right: navbar }}>
        <nav>
          <ul>
            <Link to="/"><div className='list'> <li>HOME</li></div></Link>
             <Link to="/Book"> <div className='list'> <li>Book Now</li></div></Link>
            <Link to='/service'><div className='list'> <li>SERVICES</li></div></Link>
           <Link to="contact"> <div className='list'> <li>CONTACT</li></div></Link>
           <Link to="/about"> <div className='list'> <li>About Us</li></div></Link>
           

          </ul>
        </nav>
      </div>
      <div className="menu-btn" onClick={menubarchange}>
        <img src="menu-burger.png" alt="MENU" />
      </div>







     
          
      




      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/service' element={<Services />} />
        <Route path='/about' element={<About />}/>
        <Route path='/Book' element={<Book />}/>
        <Route path='/contact' element={<Contact />} />
        <Route path='/waitlist' element={<Waitlist />} />
        <Route path='/form' element={<Form />} />
         <Route path='/admin.bman' element={<AdminButton />} />
      
  
      </Routes>


    </>

  )
}
export default App;