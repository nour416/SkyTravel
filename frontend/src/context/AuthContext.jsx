import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

// AuthContext.jsx
const login = async (email, password, role = 'passenger') => {
  setLoading(true);

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const mockUser = {
    id: Date.now().toString(),
    email,
    name: role === 'admin' ? 'Admin User' : role === 'agent' ? 'Booking Agent' : 'Passenger',
    role,
    token: `${role}-mock-token-${Date.now()}`
  };

  // Store user in localStorage per role
  localStorage.setItem(`skytravel_user_${role}`, JSON.stringify(mockUser));
  setUser(mockUser);
  setLoading(false);

  return mockUser;
};


  const register = async (userData) => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newUser = {
      id: Date.now().toString(),
      ...userData,
      role: 'passenger'
    };

    setUser(newUser);
    localStorage.setItem('skytravel_user', JSON.stringify(newUser));
    setLoading(false);
    return newUser;
  };

  const logout = () => {
    if (user?.role === 'admin') localStorage.removeItem('admin_logged_in');
    setUser(null);
    localStorage.removeItem('skytravel_user');
  };

  React.useEffect(() => {
    const storedUser = localStorage.getItem('skytravel_user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

