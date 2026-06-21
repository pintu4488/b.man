
import styles from './form.module.css';
import Footer from './Footer';
export default function Form() {
    return (
        <>
            <div className={styles.col}>
                <div className={styles.heading}> <h1>Book Your Style Now</h1></div>
                <form className={styles.form}>
                    <div><i class="fa-solid fa-user"></i> <input type="text" placeholder='Name' /></div>
                    <div><i class="fa-solid fa-phone"></i> <input type="text" placeholder='Number' /></div>

                    <select className={styles.select_bar}>
                        <option value="">Choose Hair Style</option>
                        <option value="">Style Hair</option>
                        <option value="">Normal Hair</option>
                    </select>
                    <select className={styles.select_bar}>
                        <option value="">Choose Beard</option>
                        <option value="">Styles Beard</option>
                        <option value="">Normal Beard</option>
                    </select>
                    <select className={styles.select_bar}>
                        <option value="">option</option>
                        <option value="">Face massag</option>
                        <option value="">Hair colour</option>
                        <option value="">Beard colour</option>
                        <option value="">Eyebrow theading</option>
                        <option value="">Facel</option>
                    </select>
                    <button className={styles.btn}>Book Appoinment</button>
                </form>

            </div>
        </>

    )
}