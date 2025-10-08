import React, { useState } from 'react';
import axios from 'axios';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    // Frontend validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!passwordPattern.test(password)) {
      setError(
        'Password must have at least 8 characters, one uppercase, one lowercase, one number, and one special character.'
      );
      return;
    }

    // Call backend API
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        email,
        password,
      });

      // Display message from backend
      setMessage(response.data.message);
      setEmail('');
      setPassword('');
    } catch (err) {
      console.error(err);
      // Display backend error message
      setError(err.response?.data?.message || 'Server error, please try again');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '50px auto' }}>
      <h2>Customer Registration</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password:</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: 10 }}>Register</button>
      </form>

      {error && <p style={{ color: 'red', marginTop: 10 }}>{error}</p>}
      {message && <p style={{ color: 'green', marginTop: 10 }}>{message}</p>}
    </div>
  );
}
