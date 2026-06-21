import Btn from './btn';
import Footer from './Footer';
import styles from './about.module.css';
import { Link } from 'react-router-dom';
function About() {
    return (
        <>
              <div className="header"><img src="contactheader.jpeg" alt="" /></div>


            <div className={styles.header}>
               <div className={styles.welcome}>
                <h1>Welcome to APNA SALON </h1>
                <p>(Royal Style)</p>
                <p>
                    "जहां स्टाइल और केयर का मेल होता है।"
                    APNA SALON में हमारा मकसद आपको सिर्फ एक सर्विस देना नहीं, बल्कि एक बेहतरीन और रॉयल एक्सपीरियंस देना है। हम समझते हैं कि आपका लुक आपके कॉन्फिडेंस का एक अहम हिस्सा है। इसलिए हमारी प्रोफेशनल टीम आपके बालों, स्किन और ग्रूमिंग की हर ज़रूरत का खास ख्याल रखती है।</p>
               </div>
            </div>





            <div className={styles.main_col}>
                <div className={styles.profile}><img src="myprofile.jpeg" alt="" /></div>
                <div className={styles.profile_contant}><p>नमस्ते, मैं हूँ इस सैलून का फाउंडर। मैं एक सॉफ्टवेयर इंजीनियर Mca का छात्र हूँ और साथ ही ग्रूमिंग और हेयर स्टाइलिंग का भी शौक रखता हूँ।
                    अक्सर लोग सोचते हैं कि पढ़ाई और हुनर अलग-अलग रास्ते हैं, लेकिन मेरा मानना है कि तकनीक (Technology) हमारे काम को और बेहतर बना सकती है। इसी सोच के साथ मैंने न सिर्फ कैंची थामी, बल्कि खुद अपने हाथों से इस APNA SALON ऐप और वेबसाइट को भी कोड किया है, ताकि हमारे ग्राहकों को बुकिंग करने में कोई परेशानी न हो और उन्हें एक 'रॉयल' डिजिटल एक्सपीरियंस मिले।
                    यहाँ आपको सिर्फ एक बेहतरीन हेयरकट या ग्रूमिंग सर्विस ही नहीं मिलेगी, बल्कि एक पढ़ा-लिखा, हाइजीनिक और मॉडर्न माहौल भी मिलेगा।"</p><p>Hello, I am the founder of this salon. I am a software engineer (Mca) and also passionate about grooming and hair styling.
                        people often think that education and skills are different paths, but I believe that technology can make our work even better. With this thought in mind, I not only picked up the scissors but also personally coded this APNA SALON app and website with my own hands, so that our customers do not face any hassle in booking and get a 'Royal' digital experience.
                        Here, you will not only get an excellent haircut or grooming service, but also an educated, hygienic, and modern environment."</p></div>
            </div>
            <div className={styles.main_col}>
                <div className={styles.profile_contant}><p>APNA SALON किसी एक व्यक्ति की नहीं, बल्कि हम दो भाइयों की मेहनत और सपनों की कहानी है।
                    जहाँ एक तरफ मैं (बड़ा/छोटा भाई) एक सॉफ्टवेयर इंजीनियर (Mca) हूँ, जिसने इस सैलून के डिजिटल सिस्टम और बुकिंग ऐप को खुद डिज़ाइन और कोड किया है; वहीं दूसरी तरफ मेरा भाई इस सैलून की असली जान है, जिसके हाथों में हेयर स्टाइलिंग और ग्रूमिंग का बरसों का तजुर्बा और बेहतरीन हुनर है।
                    हम दोनों मिलकर आपको एक ऐसा सैलून एक्सपीरियंस देते हैं जहाँ तकनीक की समझदारी और ग्रूमिंग की बेस्ट स्किल्स एक साथ मिलती हैं। जब आप हमारे पास आते हैं, तो आपको मिलता है बिना किसी इंतज़ार के एक परफेक्ट और रॉयल लुक!"</p><p>
                        APNA SALON is not just about a single person, but it is the story of the hard work and dreams of us two brothers.
                        While on one hand, I am a software engineer (B.Tech) who has personally designed and coded this salon's digital system and booking app; on the other hand, my brother is the real soul of this salon, possessing years of experience and excellent skills in hair styling and grooming.
                        Together, we provide you with a salon experience where technological expertise and the best grooming skills come together. When you visit us, you get a perfect and royal look without any wait!"</p></div>

                <div className={styles.profile}><img src="myprofile.jpeg" alt="" /></div>
            </div>
            <Btn/>
            <Footer />
        </>
    )
}
export default About;