import React, { useState, useEffect } from 'react';
import axios from 'axios'; 

function AdminButton() {
  const [getdata, setGatedata] = useState([]); 
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [passError, setPassError] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [shopLoading, setShopLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', number: '', hair: '', beard: '', choose: '', opstion: '' });

  const ADMIN_PASSWORD = "943573"; 
  
  const loadDashboardData = () => {
    if (!isLoggedIn) return;

    fetch('http://127.0.0.1:5000/api/get-status')
      .then((res) => res.json())
      .then((data) => {
        setIsOpen(data.is_open);
        setShopLoading(false);
      })
      .catch((err) => console.error("Error fetching status:", err));

    fetch('http://127.0.0.1:5000/api/admin-data')
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch((err) => console.error("Error fetching admin data:", err));
  };

  const fetchQueries = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:5000/get_queries');
      setGatedata(response.data);
    } catch (err) {
      console.error('Error fetching queries:', err);
    }
  };

  // सुधरा हुआ useEffect जो दोनों डेटा को आटोमेटिक रिफ्रेश करता है
  useEffect(() => {
    if (isLoggedIn) {
      loadDashboardData();
      fetchQueries(); 

      // हर 4 सेकंड में दोनों फंक्शन चलेंगे
      const interval = setInterval(() => {
        loadDashboardData();
        fetchQueries(); 
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isLoggedIn]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setPassError('');
    } else {
      setPassError('Invalid Password! Please try again.');
    }
  };

  const handleToggleShop = () => {
    fetch('http://127.0.0.1:5000/api/toggle-shop', { method: 'POST' })
      .then((res) => res.json())
      .then((data) => setIsOpen(data.is_open))
      .catch((err) => console.error(err));
  };

  const moveItem = (index, direction) => {
    const updatedList = [...appointments];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= updatedList.length) return;

    const temp = updatedList[index];
    updatedList[index] = updatedList[targetIndex];
    updatedList[targetIndex] = temp;

    setAppointments(updatedList);

    const orderedIds = updatedList.map(item => item.id);
    fetch('http://127.0.0.1:5000/api/reorder-appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ordered_ids: orderedIds })
    })
    .then(() => loadDashboardData())
    .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      fetch(`http://127.0.0.1:5000/api/manage-appointment/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete' })
      })
      .then(() => loadDashboardData());
    }
  };

  const handleDeleteQuery = (id) => {
    if (window.confirm("Are you sure you want to delete this query message?")) {
      fetch(`http://127.0.0.1:5000/api/manage-query/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete' })
      })
      .then(() => fetchQueries())
      .catch((err) => console.error("Error deleting query:", err));
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({ 
      name: item.name || '', 
      number: item.number || '', 
      hair: item.hair || '', 
      beard: item.beard || '',
      choose: item.choose || '',
      opstion: item.opstion || ''
    });
  };

  const handleUpdate = (id) => {
    fetch(`http://127.0.0.1:5000/api/manage-appointment/${id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update', ...editForm })
    })
    .then((res) => {
      if (res.ok) {
        setEditingId(null);
        loadDashboardData();
      } else {
        console.error("Server error during update operation.");
      }
    })
    .catch((err) => console.error("Network Error:", err));
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return date.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    } catch {
      return dateString;
    }
  };
   
  if (!isLoggedIn) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', fontFamily: 'Arial, sans-serif' }}>
        <div style={{ padding: '30px', maxWidth: '400px', width: '100%', border: '1px solid #ccc', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', textAlign: 'center', backgroundColor: '#fff' }}>
          <h2 style={{ marginBottom: '20px', color: '#333' }}>Admin Login</h2>
          <form onSubmit={handleLogin}>
            <input 
              type="password" 
              placeholder="Enter Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '90%', padding: '12px', fontSize: '16px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #aaa', outline: 'none' }}
              required 
            />
            {passError && <p style={{ color: '#dc3545', fontSize: '14px', margin: '0 0 15px 0', fontWeight: 'bold' }}>{passError}</p>}
            <button 
              type="submit" 
              style={{ width: '96%', padding: '12px', fontSize: '16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', transition: 'background 0.2s' }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (shopLoading) {
    return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading Dashboard Data...</p>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      
      <div style={{ textAlign: 'right', marginBottom: '10px' }}>
        <button 
          onClick={() => { setIsLoggedIn(false); setPassword(''); setShopLoading(true); }} 
          style={{ backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Logout
        </button>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '40px', backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
        <h2 style={{ marginBottom: '20px', color: '#333' }}>Salon Control Panel</h2>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
          <div 
            onClick={handleToggleShop}
            style={{
              width: '100px',
              height: '50px',
              backgroundColor: isOpen ? '#28a745' : '#dc3545',
              borderRadius: '50px',
              position: 'relative',
              cursor: 'pointer',
              boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.2), 0 4px 10px rgba(0,0,0,0.1)',
              transition: 'background-color 0.4s ease'
            }}
          >
            <div style={{ width: '40px', height: '40px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '5px', left: isOpen ? '55px' : '5px', boxShadow: '0 2px 5px rgba(0,0,0,0.3)', transition: 'left 0.3s' }} />
          </div>
          <span style={{ fontSize: '22px', fontWeight: 'bold', color: isOpen ? '#28a745' : '#dc3545' }}>
            {isOpen ? 'Shop is Open' : 'Shop is Closed'}
          </span>
        </div>
      </div>

      <div style={{ marginBottom: '50px' }}>
        <h3 style={{ color: '#444', borderBottom: '2px solid #ddd', paddingBottom: '8px' }}>Live Waiting List Management</h3>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <thead>
            <tr style={{ backgroundColor: '#f4f4f4', borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '12px', textAlign: 'center' }}>No.</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Mobile Number</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Appointment Time (Choose)</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Hair Style</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Beard Style</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Created At</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Reorder</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((item, index) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #eee', backgroundColor: editingId === item.id ? '#fff9db' : 'white' }}>
                <td style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#555' }}>{index + 1}</td>
                
                {editingId === item.id ? (
                  <>
                    <td style={{ padding: '8px' }}>
                      <input type="text" value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} style={{ width: '90%', padding: '4px' }} />
                    </td>
                    <td style={{ padding: '8px' }}>
                      <input type="text" value={editForm.number} onChange={(e) => setEditForm({...editForm, number: e.target.value})} style={{ width: '90%', padding: '4px' }} />
                    </td>
                    <td style={{ padding: '8px' }}>
                      <input type="text" value={editForm.choose} onChange={(e) => setEditForm({...editForm, choose: e.target.value})} style={{ width: '90%', padding: '4px', fontWeight: 'bold', color: '#0056b3' }} />
                    </td>
                    <td style={{ padding: '8px' }}>
                      <input type="text" value={editForm.hair} onChange={(e) => setEditForm({...editForm, hair: e.target.value})} style={{ width: '90%', padding: '4px' }} />
                    </td>
                    <td style={{ padding: '8px' }}>
                      <input type="text" value={editForm.beard} onChange={(e) => setEditForm({...editForm, beard: e.target.value})} style={{ width: '90%', padding: '4px' }} />
                    </td>
                    <td style={{ padding: '12px', color: '#666', fontSize: '13px' }}>{formatDateTime(item.created_at)}</td>
                  </>
                ) : (
                  <>
                    <td style={{ padding: '12px' }}>{item.name}</td>
                    <td style={{ padding: '12px' }}>{item.number}</td>
                    <td style={{ padding: '12px', fontWeight: 'bold', color: '#e67e22' }}>{item.choose || 'N/A'}</td>
                    <td style={{ padding: '12px' }}>{item.hair || '-'}</td>
                    <td style={{ padding: '12px' }}>{item.beard || '-'}</td>
                    <td style={{ padding: '12px', color: '#666', fontSize: '13px' }}>{formatDateTime(item.created_at)}</td>
                  </>
                )}

                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <button onClick={() => moveItem(index, 'up')} disabled={index === 0} style={{ marginRight: '5px', cursor: 'pointer', padding: '4px 8px' }}>🔼</button>
                  <button onClick={() => moveItem(index, 'down')} disabled={index === appointments.length - 1} style={{ cursor: 'pointer', padding: '4px 8px' }}>🔽</button>
                </td>

                <td style={{ padding: '12px', textAlign: 'center' }}>
                  {editingId === item.id ? (
                    <button onClick={() => handleUpdate(item.id)} style={{ backgroundColor: '#28a745', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '5px' }}>Save</button>
                  ) : (
                    <button onClick={() => startEdit(item)} style={{ backgroundColor: '#17a2b8', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '5px' }}>Edit</button>
                  )}
                  <button onClick={() => handleDelete(item.id)} style={{ backgroundColor: '#dc3545', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                </td>
              </tr>
            ))}
            {appointments.length === 0 && (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '20px', color: '#888' }}>No customers found in the waiting list.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3 style={{ color: '#444', borderBottom: '2px solid #ddd', paddingBottom: '8px' }}>User Queries List</h3>
        {getdata && getdata.length === 0 ? (
          <p style={{ color: '#888', fontStyle: 'italic', marginTop: '10px' }}>No new messages available.</p>
        ) : (
          <div className="queries-list" style={{ marginTop: '15px' }}>
            {getdata && getdata.map((item, index) => {
              const currentId = item.id !== undefined ? item.id : item[0];
              const currentName = item.name !== undefined ? item.name : item[1];
              const currentEmail = item.email !== undefined ? item.email : item[2];
              const currentContact = item.contact !== undefined ? item.contact : item[3];
              const currentQuery = item.querya !== undefined ? item.querya : item[4];
              const currentCreatedAt = item.created_at !== undefined ? item.created_at : item[5];

              return (
                <div key={currentId || index} style={{ border: '1px solid #ccc', padding: '15px', margin: '15px 0', borderRadius: '8px', backgroundColor: '#fdfdfd', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', position: 'relative' }}>
                  
                  <button 
                    onClick={() => handleDeleteQuery(currentId)}
                    style={{ position: 'absolute', top: '15px', right: '15px', backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
                  >
                    Delete Message
                  </button>

                  <h4 style={{ margin: '0 0 8px 0', color: '#007bff', maxWidth: '80%' }}>Name: {currentName}</h4>
                  <p style={{ margin: '4px 0', color: '#555' }}><strong>Email:</strong> {currentEmail}</p>
                  <p style={{ margin: '4px 0', color: '#555' }}><strong>Mobile:</strong> {currentContact}</p>
                  <p style={{ margin: '8px 0 4px 0', padding: '8px', backgroundColor: '#f1f1f1', borderRadius: '4px', color: '#333' }}>
                    <strong>Message:</strong> {currentQuery}
                  </p>
                  <small style={{ color: '#aaa', display: 'block', marginTop: '8px', textAlign: 'right' }}>
                    Date: {formatDateTime(currentCreatedAt)}
                  </small>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}

export default AdminButton;