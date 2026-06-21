import './App.css';
export default function Footer() {
    return (
        <>
        
            <section id='footer'>
                <div className='tittle-text'>
                    <p> CONTACT</p>
                    <h4>Visit our Shop Today</h4>
                </div>
                <div className="footer-row">
                    <div className="footer-right">
                        <div className="img"> <img className='profile' src="profile.jpeg" alt="" /></div>
                        <h1>APNA SALON</h1>
                        <div className='text-profile'><p >ब्यूटी सिर्फ एक सर्विस नहीं, एक आर्ट है। मैं यहाँ सिर्फ आपके बाल काटने नहीं, बल्कि आपके कॉन्फिडेंस को एक नया लुक देने के लिए हूँ। आइए, आपके बेस्ट वर्जन से मिलते हैं।"</p></div>
                    </div>
                    <div className="footer-center">
                        <h1>Our Services</h1>
                       <ul>
                        <ol>Hair cut</ol>
                         <ol>Hair colour</ol>
                          <ol>Beard Trim</ol>
                           <ol>Beard color</ol>
                            <ol>Facial</ol>
                          <ol>Threading</ol>  
                       </ul>






                    
                    </div>

                    <div className="footer-left">
                        <h1>Contact Us</h1>
                        <div className='contact-icon'> <i className="fa-solid fa-phone"></i> <a href="tel:9534049901">+919534049901</a> </div>
                        <div className='contact-icon'><i className="fa-solid fa-phone"></i>  <a href="tel:8340144406">+918340144406</a></div>
                        <div className='contact-icon'><i className="fa-solid fa-message"></i> <a href="mailto:yourmail@example.com">Email</a></div>
                        <div className='contact-icon'> <i class="fa-solid fa-location-dot"></i><a href="https://goo.gl/maps/ANV9GLKy63UuzXmt8?g_st=aw">Rajapur Indranagar Dabal <br />transformar,Patna</a> </div>
                    </div>
                </div>
                <div   className="our-socials">

                    <div className="socila-icon">
                        <div className="insta"><a href=""><i class="fa-brands fa-square-instagram"></i></a></div>
                        <div className="facebook"><a href=""><i class="fa-brands fa-square-facebook"></i></a></div>
                        <div className="linind"><a href=""><i class="fa-brands fa-square-linkedin"></i></a></div>
                        <div className="youtube"><a href=""><i class="fa-brands fa-youtube"></i></a></div>
                    </div>
                </div>
                <div className='copyright'>
                    <p>Copyright 2026 Apna Salon.! Developed by Pintu Kumar</p>

                </div>
            </section>
            
        </>

    )
}

