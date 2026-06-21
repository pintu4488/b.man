import styles from './service.module.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';
function Services(){
    
    return(
        <>
        <div className={styles.header}>
            <img src="contactheader.jpeg" alt="" />
        </div>
        <div className={styles.header_tittle}><h1>Our Services</h1></div>
        <div className={styles.boyimg}>
            <img src="boy.jpeg" alt="" />
        </div>

        <div className={styles.service_list}>
            <div className={styles.hairstyle}>
                <h1>Cut and Hair Care</h1>
                <ul>
                    
                     <li>Shompoo & Conditioning</li>
                      <li>Head Massage</li>
                       <li>Beard Styling</li>
                        <li>Hair/Beard Colouring</li>
                </ul>
            </div>
            <div className={styles.haircolor}> 
                <h1>Hair Colour</h1>
                <ul>
                    
                     <li>Hair Colour</li>
                      <li>Hi-Lite</li>
                       <li>Beard Colour</li>
                        
                </ul>
                </div>
            <div className={styles.hairtexture}>
                <h1>Hair Texture</h1>
                 <ul>
                    <li>Strainghtening</li>
                     <li>Smoothening</li>
                      <li>Rebonding</li>
                       <li>Perming</li>
                        
                </ul>
            </div>
            <div className={styles.makeup}>
                <h1>Make Up</h1>
                 <ul>
                    <li>Party Make Up</li>
                     <li>Engagement Make up</li>
                      <li>Bridal & Reception Make Up</li>
                       <li>Base Make Up</li>
                        <li>Eye Make Up</li>
                </ul>
            </div>
        </div>
        <div className={styles.face_boy}>
            <img src="boy2.jpeg" alt="" />
        </div>
         <div className={styles.service_list}>
            <div className={styles.hairstyle}>
                <h1>Cut and Hair Care</h1>
                <ul>
                    
                     <li>Shompoo & Conditioning</li>
                      <li>Head Massage</li>
                       <li>Beard Styling</li>
                        <li>Hair/Beard Colouring</li>
                </ul>
            </div>
            <div className={styles.haircolor}> 
                <h1>Hair Colour</h1>
                <ul>
                    
                     <li>Hair Colour</li>
                      <li>Hi-Lite</li>
                       <li>Beard Colour</li>
                        
                </ul>
                </div>
            <div className={styles.hairtexture}>
                <h1>Hair Texture</h1>
                 <ul>
                    <li>Strainghtening</li>
                     <li>Smoothening</li>
                      <li>Rebonding</li>
                       <li>Perming</li>
                        
                </ul>
            </div>
            <div className={styles.makeup}>
                <h1>Make Up</h1>
                 <ul>
                    <li>Party Make Up</li>
                     <li>Engagement Make up</li>
                      <li>Bridal & Reception Make Up</li>
                       <li>Base Make Up</li>
                        <li>Eye Make Up</li>
                </ul>
            </div>
        </div>
        <div className={styles.btn}> <Link to="/Book">Book Appointmen</Link></div>
        <Footer/>
        </>
    )
}
export default Services;