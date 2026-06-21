import Footer from './Footer';
import { useState } from 'react';
import './App.css';
import { Link } from 'react-router-dom';
import Header from './Manheader';
import Book from './book.jsx';
import Waitlist from './Waitinglist.jsx';
import Form from './form.jsx';
import  FeedbackForm from './feedback.jsx';
function Home() {


  return (
    <>
      <Header />
      <section className='col-wailing'>
        <div className="col-row_right"> <Waitlist/></div>
        <div className="col-row_left"><Book/></div>
      </section>
      <section id='features'>
        <div className='tittle-text'>
          <p>FEATURES</p>
          <h4>Why Choose Us ?</h4>
        </div>
        <div className='feature-box'>
          <div className="feature-row">
            <div className='feature'>

              <h1>Experienced Staff</h1>
              <div className="feature-desc">
                <div className="feature-icon"><i className="fa-solid fa-shield-halved"></i></div>
                <div className="feature-text">
                  <p> ​"Our professional and highly trained stylists ensure you get the perfect look every single time."</p>
                </div>
              </div>
            </div>
            <div className="feature">
              <h1>Pre booking Online</h1>
              <div className="feature-desc">
                <div className="feature-icon"><i className="fa-solid fa-check-square"></i></div>
                <div className="feature-text">
                  <p>"Get premium hair and grooming services from experts at prices that fit perfectly within your budget." </p>
                </div>
              </div>
            </div>
            <div className="feature">
              <h1>Affordable Price</h1>
              <div className="feature-desc">
                <div className="feature-icon"><i className="fa-solid fa-inr"></i></div>
                <div className="feature-text">
                  <p>"Book your slot online in advance to skip the queue and enjoy a hassle-free, zero-waiting grooming experience." </p>
                </div>

              </div>
            </div>

          </div>
          <div className="feature-img">
            <img src="imgmain.jpeg  " alt="" />
            <div className="feature-div-img">

            </div>
          </div>
        </div>

      </section>

      <section id='services'>
        <div className='tittle-text'>
          <p> SERVICES</p>
          <h4>We Provide Better</h4>
        </div>
        <div className="service-box">
          <div className="single-service-box">
            <img src="https://res.cloudinary.com/dpvs1afkj/image/upload/q_auto/f_auto/v1777914714/file_00000000d33c71fa9c01a4f0b7457876_3_gbzwek.png" alt="" />
            <div className="overlay"></div>
            <div className="ser-desc">
              <h3>Hair Styling</h3>
              <hr />
              <p>"Trendy haircuts, classic trims, and expert hair styling tailored perfectly to suit your face shape and personality."</p>
            </div>
          </div>
          <div className="single-service-box">
            <img src="https://res.cloudinary.com/dpvs1afkj/image/upload/q_auto/f_auto/v1777914715/file_00000000d33c71fa9c01a4f0b7457876_2_yb8tqe.png" alt="" />
            <div className="overlay"></div>
            <div className="ser-desc">
              <h3>Hair Wash</h3>
              <hr />
              <p>"Cleanse and nourish your hair with a deeply relaxing hair wash using premium salons-quality shampoos."</p>
            </div>
          </div>
          <div className="single-service-box">
            <img src="https://res.cloudinary.com/dpvs1afkj/image/upload/q_auto/f_auto/v1777914715/file_00000000d33c71fa9c01a4f0b7457876_4_krmjal.png" alt="" />
            <div className="overlay"></div>
            <div className="ser-desc">
              <h3>Beard Trim</h3>
              <hr />
              <p>"Get a sharp, clean, and perfectly shaped beard that complements your facial features and style."</p>
            </div>
          </div>
          <div className="single-service-box">
            <img src="https://res.cloudinary.com/dpvs1afkj/image/upload/q_auto/f_auto/v1777914714/file_00000000d33c71fa9c01a4f0b7457876_10_gba207.png" alt="" />
            <div className="overlay"></div>
            <div className="ser-desc">
              <h3>Face Massage</h3>
              <hr />
              <p>Relax and rejuvenate your skin with a refreshing face massage that boosts glow and removes tiredness."</p>
            </div>
          </div>

          <div className="single-service-box">
            <img src="https://res.cloudinary.com/dpvs1afkj/image/upload/q_auto/f_auto/v1777914713/file_00000000d33c71fa9c01a4f0b7457876_x4dzeg.png" alt="" />
            <div className="overlay"></div>
            <div className="ser-desc">
              <h3>Hair Colour</h3>
              <hr />
              <p>"Enhance your look with premium, safe, and long-lasting hair coloring services from our styling experts."</p>
            </div>
          </div>
          <div className="single-service-box">
            <img src="https://res.cloudinary.com/dpvs1afkj/image/upload/q_auto/f_auto/v1777914713/file_00000000d33c71fa9c01a4f0b7457876_14_ogz3zl.png" alt="" />
            <div className="overlay"></div>
            <div className="ser-desc">
              <h3>Eyebrows Threading</h3>
              <hr />
              <p>"Perfectly shaped and clean eyebrows done gently by experts to highlight your eyes and face look."</p>
            </div>
          </div>
        </div>
      </section>
      <section id='fed-section'>
        <div className='tittle-text'>
          <p> SERVICES</p>
          <h4>Customber Feedback</h4>
        </div >

        <div className="feedback-row">
          <div className="feedback-col">
            <div className="user">
              <img src="bannerimg-1.jpeg" alt="" />
            </div>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas voluptatibus facilis mol</p>
          </div>
          <div className="feedback-col">
            <div className="imgbox">
              <img src="" alt="hhhhhhhhhhhh" />
            </div>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas voluptatibus facilis mol</p>
          </div>
          <div className="feedback-col">
            <div className="imgbox">
              <img src="" alt="hhhhhhhhhhhhhh" />
            </div>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas voluptatibus facilis mol</p>
          </div>
        </div>

      </section>
       < FeedbackForm/>
      <Footer />
      
    </>

  )
}
export default Home;