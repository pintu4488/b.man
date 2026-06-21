import styles from './mob-footer.module.css';
import { Link } from 'react-router-dom';
export default function Footer_mob(){
    return(
        
         <div className={styles.col}>
            <div className={styles.row}>
                <div className={styles.home}><Link to="/"><i className="fa-solid fa-house-chimney">
                    <p>home</p></i></Link></div>
                <div className={styles.service}><Link to="/service"><i className="fa-solid fa-scissors"><p>services</p></i></Link></div>
                <div className={styles.book}><Link to="/Book"><i className="fa-solid fa-calendar-days"><p>book</p></i></Link></div>
                <div className={styles.wait}><Link to="/waitlist"><i className="fa-solid fa-hourglass-end"><p>wait list</p></i></Link></div>
                <div className={styles.contact}><Link to="/contact"><i className="fa-solid fa-handshake"><p>contact</p></i></Link></div>
            </div>

         </div>
        
    )
}