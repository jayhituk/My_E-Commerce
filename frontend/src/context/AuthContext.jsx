import { createContext, useContext, useEffect, useState } from 'react';
import API from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const adminToken = localStorage.getItem('adminToken');
      const userToken = localStorage.getItem('userToken');

      try {
        if (adminToken) {
          await API.get('/admin/profile');
          setIsAdmin(true);
        } else if (userToken) {
          const res = await API.get('/users/profile');
          setUser(res.data.user);
        }
      } catch {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('userToken');
        setIsAdmin(false);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('userToken');
    setIsAdmin(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, isAdmin, setIsAdmin, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
