import React from 'react';
import { useState, useEffect } from 'react';
import { LoginForm } from './components/LoginForm';
import { Header } from './components/Header';
import { ShipmentList } from './components/ShipmentList';
import { AuthService } from './services/authService';
import { ShipmentService } from './services/shipmentService';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    setIsAuthenticated(AuthService.isAuthenticated());
    
    // Initialize sample data if needed
    ShipmentService.initializeSampleData();
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onLogout={handleLogout} />
      <ShipmentList />
    </div>
  );
}

export default App;
