import styles from './btn.module.css';
import { Link } from 'react-router-dom';
export default function Btn(){
    return(
        <>
         <div className={styles.btn}> <Link to="/Book">Book Appointmen</Link></div>
        </>
    )
}