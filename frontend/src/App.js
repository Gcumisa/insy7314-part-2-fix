import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import RegisterPage from './pages/RegisterPage';

function App() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div>
      <div style={{ textAlign: 'center', margin: 20 }}>
        <button onClick={() => setShowLogin(true)}>Login</button>
        <button onClick={() => setShowLogin(false)}>Register</button>
      </div>

      {showLogin ? <LoginForm /> : <RegisterPage />}
    </div>
  );
}

export default App;
