import Swal from 'sweetalert2';
import { useEffect, useState } from 'react';
import styles from './book.module.css';
import Footer from './Footer';
export default function Book() {
  const [data, setData] = useState({
    name: "",
    number: "",
    hair: "",
    beard: "",
    opstion: "",
    choose: "",
  });
  const [wait, setwait] = useState(false)

  const handelchange = (e) => {

    const { name, value } = e.target;
    if (name === "name") {
      if (!/^[a-zA-z ]*$/.test(value) || value.length > 20) {
       Swal.fire({
  icon: 'error',
  title: 'अमान्य नाम!',
  text: 'कृपया नाम में केवल Alphabet (A-Z, a-z) के अक्षरों का ही उपयोग करें।',
  confirmButtonColor: '#EF4444'
    }); return;
      }
    }
    if (name === "number") {
      if (!/^[0-9 ]*$/.test(value) || value.length > 10) {
       Swal.fire({
  icon: 'error',
  title: 'अमान्य मोबाइल नंबर!',
  text: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
  confirmButtonColor: '#EF4444'
    }); return;
      }
    }
    setData({
      ...data,
      [name]: value
    })
  }
  const formsubmit = async (e) => {
    e.preventDefault();
    if (data.name.trim() == "") {
      Swal.fire({
  icon: 'error',
  title: 'नाम आवश्यक है!',
  text: 'कृपया अपना नाम दर्ज करें। नाम खाली नहीं छोड़ सकते।',
  confirmButtonColor: '#EF4444'
   }); return
    };
    if (data.number.trim() == "") {
       Swal.fire({
  icon: 'error',
  title: 'Number आवश्यक है!',
  text: 'कृपया अपना number दर्ज करें।',
  confirmButtonColor: '#EF4444'
   });return
    };
    if (data.number.length != 10) {
      Swal.fire({
  icon: 'error',
  title: 'अमान्य मोबाइल नंबर!',
  text: 'कृपया सही मोबाइल नंबर दर्ज करें।',
  confirmButtonColor: '#EF4444'
});
 return
    }
    if (data.beard == "" && data.hair == "") {
     Swal.fire({
  icon: 'error',
  title: 'चयन आवश्यक है!',
  text: 'कृपया Hair और Beard में से कोई एक विकल्प चुनें।',
  confirmButtonColor: '#EF4444'
}); return
    };
    if(data.choose == ""){ Swal.fire({
  icon: 'error',
  title: 'Time',
  text: 'please select Time',
  confirmButtonColor: '#EF4444'
}); return}
    setwait(true);
    setTimeout(() => { setwait(false); }, 20000);
    try {
      const response = await
        fetch('http://127.0.0.1:5000/api/data',
          {
            method: 'POST', headers: { 'Content-Type': 'application/json', },
            body: JSON.stringify(data),
          });
      if (response.ok) {
        Swal.fire({
          icon: '<i class="fa-solid fa-user"></i>',
          title: 'number',
          text: 'secsses full',
          confirmButtonColor: '#EF4444'
        });
      } else { alert("conection nhi ho paya"); }
    }
    catch {
      alert("conection nhi ho paya")
    }
  }





  return (
    <>
      <div className={styles.col}>
        <div className={styles.heading}> <h1>Book Your Style Now</h1></div>
        <form className={styles.form} onSubmit={formsubmit}>
          <div><i class="fa-solid fa-user"></i> <input type="text" placeholder='Name' required name='name' value={data.name} onChange={handelchange} /></div>
          <div><i class="fa-solid fa-phone"></i>
            <input type="text" placeholder='Number' name='number' value={data.number} onChange={handelchange} />
          </div>

          <select className={styles.select_bar} value={data.hair} name='hair' onChange={handelchange}>
            <option value="nul">Choose Hair Style</option>
            <option value="style_Hair">Style Hair</option>
            <option value="Normal_Hair">Normal Hair</option>
          </select>
          <select className={styles.select_bar} name='beard' value={data.beard} onChange={handelchange}>
            <option value="nul">Choose Beard</option>
            <option value="Style_Beard">Styles Beard</option>
            <option value="Normal.Beard">Normal Beard</option>
          </select>
             


             <select className={styles.select_bar} name='choose' value={data.choose} onChange={handelchange}>
             <option value="" disabled selected> Choose Time</option>
            <option value="7am">7 am</option>
            <option value="7.40 am">7.40 am</option>
            <option value="8.10 am">8.10 am</option>
            <option value="8.40 am">8.40 am</option>
            <option value="7.40 am">9.10 am</option>
            <option value="10.40 am">10.40 am</option>
            <option value="7am">11.10 am</option>
            <option value="12.40 am">12.40 am</option>
            <option value="1.10 am">1.10 pm</option>
            <option value="1.40 pm">1.40 pm</option>
            <option value="2.10 pm">2.10 pm</option>
            <option value="4.00 pm"> 4 pm</option>
            <option value="4.30 pm">4.30 pm</option>
            <option value="5.00 pm">5 pm</option>
            <option value="5.30 pm">5.30 pm</option>
            <option value="6.00 pm">6 pm</option>
            <option value="6.30 pm">6.30 pm</option>
            <option value="7.00 pm">7 pm</option> 
            <option value="7.30 pm">7.30 pm</option> 
            <option value="8.00 pm">8 pm</option>


          </select>






          <select className={styles.select_bar} name='opstion' value={data.opstion} onChange={handelchange}>
            <option value="Nul">option</option>
            <option value="a">Hair Cut</option>
            <option value="b">Hair colour</option>
            <option value="c">Beard colour</option>
             <option value="c">Beard Trim</option>
            <option value="d">Eyebrow theading</option>
            <option value="e">Facial </option>
            <option value="e">Face Cleanup </option>
             <option value="e">Face Massage </option>
          </select>
          <button className={styles.btn} disabled={wait} >{wait ? "wait few second" : "Book Appoinment"}</button>

        </form>

      </div>
    </>

  )
}