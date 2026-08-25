import { useState } from 'react';
import './App.css';

function App() {
  // State to hold input values
  const [formData, setFormData] = useState({ name: '', email: '' });
  
  // State for status messages and button loading state
  const [message, setMessage] = useState({ text: '', color: '' });
  const [loading, setLoading] = useState(false);

  // Handle typing into form fields
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission to Backend API
  const handleSubmit = async (e) => {
    console.log('=== Form Submit Triggered ===');
    e.preventDefault();
    console.log('Form prevented default');
    
    setLoading(true);
    setMessage({ text: 'Submitting...', color: 'black' });

    console.log('Submitting form with data:', formData);

    try {
      console.log('Starting fetch request...');
      const response = await fetch('http://localhost:3000/api/add-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      console.log('Response received, status:', response.status);
      const result = await response.json();
      console.log('API Response:', result);

      if (result.success) {
        setMessage({ text: result.message, color: 'green' });
        setFormData({ name: '', email: '' }); // Clear input fields
      } else {
        setMessage({ text: result.message, color: 'red' });
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage({ text: 'Server se connect nahi ho paya!', color: 'red' });
    } finally {
      setLoading(false);
      console.log('=== Form Submit Complete ===');
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2>Add User</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Full Name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Enter Email Address"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Data'}
          </button>
        </form>

        {message.text && (
          <p style={{ color: message.color, marginTop: '15px', fontWeight: 'bold' }}>
            {message.text}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;