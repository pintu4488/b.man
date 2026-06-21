import React, { useState } from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

const FeedbackForm = () => {
  const [user, setUser] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState('');

  const handleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    setUser({
      name: decoded.name,
      email: decoded.email,
      picture: decoded.picture
    });
    setStatus('लॉगिन सफल! अब अपना फीडबैक लिखें।');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback) return alert('कृपया फीडबैक खाली न छोड़ें!');

    try {
      const response = await fetch('http://localhost:5000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: user.name,
          email: user.email,
          profile_pic: user.picture,
          feedback_text: feedback
        })
      });

      const resData = await response.json();
      if (response.ok) {
        setStatus('🎉 आपका फीडबैक दर्ज कर लिया गया है। धन्यवाद!');
        setFeedback('');
      } else {
        setStatus(`गड़बड़: ${resData.error}`);
      }
    } catch (err) {
      setStatus('सर्वर से कनेक्ट करने में समस्या आ रही है।');
    }
  };

  return (
    // अपनी कॉपी की हुई Google Client ID यहाँ नीचे " " के बीच में पेस्ट करें
    <GoogleOAuthProvider clientId="463014818852-h2ja8sl8m6nsomtc4s7mk89le8jv8s3h.apps.googleusercontent.com">
      <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#fff', color: '#333' }}>
        <h2>ग्राहक फीडबैक फॉर्म</h2>
        
        {status && <p style={{ color: 'blue' }}>{status}</p>}

        {!user ? (
          <div>
            <p>फीडबैक देने के लिए कृपया पहले गूगल से लॉगिन करें:</p>
            <GoogleLogin
              onSuccess={handleSuccess}
              onError={() => setStatus('गूगल लॉगिन विफल रहा। दोबारा प्रयास करें।')}
            />
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
              <img src={user.picture} alt="profile" style={{ borderRadius: '50%', width: '40px', marginRight: '10px' }} />
              <div>
                <strong>{user.name}</strong> <br />
                <span style={{ fontSize: '12px', color: '#666' }}>{user.email}</span>
              </div>
            </div>

            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="आपका अनुभव कैसा रहा? यहाँ लिखें..."
              rows="4"
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', marginBottom: '10px', color: '#333', backgroundColor: '#fff' }}
              required
            />
            <button type="submit" style={{ background: '#28a745', color: '#fff', padding: '10px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer', width: '100%' }}>
              फीडबैक भेजें
            </button>
          </form>
        )}
      </div>
    </GoogleOAuthProvider>
  );
};

export default FeedbackForm;