import axios from 'axios';
import Swal from 'sweetalert2';
import Book from './book.jsx';
import Footer from './Footer';
import styles from './contact.module.css';
import { useState } from 'react';

export default function Contact() {
    const [data, setData] = useState({
        name: "",
        email: "",
        contact: "",
        query: ""
    });

    // बटन के लैग और मल्टी-क्लिक को रोकने के लिए लोडिंग स्टेट
    const [loading, setLoading] = useState(false); 

    const changeHandel = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    };

    const sendSubmit = async (e) => {
        e.preventDefault();
        if (loading) return; // अगर रिक्वेस्ट पहले से जा रही है, तो दोबारा क्लिक न होने दें

        setLoading(true); // लोडिंग शुरू करें
        try { 
            const response = await axios.post('http://127.0.0.1:5000/query', data);
            
            if (response.status === 200) {
                setData({ name: "", email: '', contact: '', query: '' });
                Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: 'Your query has been submitted successfully!',
                    confirmButtonColor: '#10B981'
                });
            }
        } catch (error) { 
            console.error("Error submitting enquiry:", error);
            Swal.fire({
                icon: 'error',
                title: 'Enquiry Error',
                text: 'Please try again later.',
                confirmButtonColor: '#EF4444'
            }); 
        } finally {
            setLoading(false); // रिक्वेस्ट पूरी होने पर बटन को वापस सामान्य करें
        }
    };

    return (
        <>
            <div className={styles.header}>
                <img src="contactheader.jpeg" alt="" />
            </div>
            <div className={styles.header_tittle}><h1>CONTACT US</h1></div>
            <div className={styles.col}>
                <div className={styles.row_right}>
                    <h1>HEADOFFICE <hr /></h1>
                    <ul>
                        <li><i className="fa-solid fa-location-dot"></i>RajaPur Indranagar dobulransformar patna </li>
                        <li><i className="fa-solid fa-phone"></i>9534049901 </li>
                        <li><i className="fa-regular fa-clock"></i>Open until 09:00PM </li>
                        <li><i className="fa-solid fa-at"></i>ariyankr67@gmail.com </li>
                        <li><i className="fa-solid fa-comments"></i>Feedback:ariyankr@gmail.com</li>
                        <li><img src=".png" alt="" />RajaPur Indranagar dobulransformar patna </li>
                    </ul>
                    <div className="folow_us">
                        <h1>Follow us</h1>
                        <div>
                            <a href="https://www.facebook.com/share/17oMcP9CT8/" className={styles.icon}><i className="fa-brands fa-square-facebook"></i></a>
                            <a href="#"><i className="fa-brands fa-square-twitter"></i></a>
                            <a href="https://www.instagram.com/master.k_r_i_s_h_n_a?igsh=ZHJlaGlsbmIwem1j"><i className="fa-brands fa-square-instagram"></i></a>
                        </div>
                    </div>
                </div>
                <div className={styles.row_left}>
                    <h1>SEND QUERY</h1><hr />
                    <form onSubmit={sendSubmit}>
                        <div>
                            <i className="fa-solid fa-user"></i>
                            <input type="text" placeholder='NAME' name='name' required value={data.name} onChange={changeHandel} />
                        </div>

                        <div> 
                            <i className="fa-solid fa-message"></i> 
                            <input type="email" placeholder='Email' name='email' value={data.email} onChange={changeHandel} />
                        </div>
                        
                        <div> 
                            <i className="fa-solid fa-phone"></i> 
                            <input type="text" required placeholder='Contact' name='contact' value={data.contact} onChange={changeHandel} />
                        </div>
                        
                        <div> 
                            <i className="fa-solid fa-comment-dots "></i> 
                            <input type="text" required placeholder='Query' name='query' value={data.query} onChange={changeHandel} />
                        </div>
                        {/* बटन को लोडिंग के दौरान डिसेबल किया गया है */}
                        <button className={styles.btn} type='submit' disabled={loading}>
                            {loading ? 'Sending...' : 'Send Query'}
                        </button>
                    </form>
                </div>
            </div>
            <div className={styles.iframe}>
                <iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3597.402037188296!2d85.11810707539587!3d25.62477897743819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjXCsDM3JzI5LjIiTiA4NcKwMDcnMTQuNSJF!5e0!3m2!1shi!2sin!4v1781332313381!5m2!1shi!2sin" width="100" height="100" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
            <div className={styles.description}>
                <h1>Looking for a fresh new look? </h1>
                <p>
                    APNA HAIR CUTTING SALON is here to transform your style!
                    In our beautiful salon in Patna, we bring you the finest hair, skin, and beauty services. Our professional stylists perform every service with perfection, ensuring that when you walk out of our salon, you have a big smile on your face. Good vibes, great coffee, and an amazing makeover all under one roof.
                </p>
            </div>
            <Book />
            <Footer />
        </>
    );
}