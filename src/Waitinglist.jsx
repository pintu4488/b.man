import { useEffect, useState } from 'react';
import styles from './wait-list.module.css';

export default function Wait(){
   const [resivdata, setResivdata] = useState([]);
   const [isOpen, setIsOpen] = useState(false);

   const get_data = async () => {
     try {
       const res = await fetch('http://127.0.0.1:5000/api/get-data');
       if (res.ok){
         const resData = await res.json();
         setResivdata(resData);
       }
     } catch {
       console.log("connection nahi ho paya get data se");
     }
   }

   useEffect(() => {
     fetch('http://127.0.0.1:5000/api/get-status')
       .then((res) => res.json())
       .then((data) => setIsOpen(data.is_open))
       .catch((err) => console.error("स्टेटस लाने में एरर आया:", err));
       
     get_data(); 
     const timer = setInterval(get_data, 3000);
     return () => clearInterval(timer);
   }, []);

  return(
    <>
    <div className={styles.col}>
      <div className={styles.row}><h1>Waiting List </h1></div>
       
      <div>
        <div style={{ textAlign: 'center', margin: '20px 0', fontFamily: 'Arial, sans-serif' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 20px',
            borderRadius: '30px',
            backgroundColor: isOpen ? '#e8f5e9' : '#ffebee', 
            border: `2px solid ${isOpen ? '#28a745' : '#dc3545'}`
          }}>
            <span style={{
              width: '12px',
              height: '12px',
              backgroundColor: isOpen ? '#28a745' : '#dc3545',
              borderRadius: '50%',
              display: 'inline-block'
            }}></span>
            
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: isOpen ? '#28a745' : '#dc3545' }}>
              {isOpen ? 'दुकान खुली है' : 'दुकान बंद है'}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.list}>
        {resivdata.length === 0 ? (
          <p>कोई डेटा नहीं मिला।</p>
        ) : (
          /* FIXED: यहाँ से index हटाकर सिर्फ item रखा है */
          resivdata.map((item) => {
            return (
              /* FIXED: key में index की जगह item.id का इस्तेमाल किया है */
              <div key={item.id} className={styles.list_box}>
                <div className={styles.box} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  width: '100%'
                }}> 
                  
                  {/* नाम और सीरियल नंबर बॉक्स */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {/* FIXED: अगर queue_no न मिले तो बैकअप में उसकी id दिखेगी */}
                    <span><strong>#{item.queue_no || item.id}</strong></span>
                    <p style={{ margin: 0 }}>
                      {item.name}
                    </p>
                  </div>
                  
                  {/* Choose डेटा दिखाने वाला बॉक्स */}
                  <div style={{ 
                    marginLeft: 'auto', 
                    fontWeight: 'bold', 
                    color: '#e67e22', 
                    backgroundColor: '#fff5f0', 
                    padding: '6px 14px', 
                    borderRadius: '20px',
                    fontSize: '14px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                  }}>
                    {/* FIXED: अगर choose खाली हो तो "Time N/A" दिखेगा ताकि एरर न आए */}
                    ✨ {item.choose || "Time N/A"}
                  </div>

                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
    </>
  );
}