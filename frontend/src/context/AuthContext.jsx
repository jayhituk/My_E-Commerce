import { useEffect, useState } from "react";
import API from "../api/axios";
import { AuthContext } from "./authContextStore";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const adminToken = localStorage.getItem("adminToken");
      const userToken = localStorage.getItem("userToken");

      try {
        if (adminToken) {
          await API.get("/admin/profile");
          setIsAdmin(true);
        } else if (userToken) {
          const res = await API.get("/users/profile");
          setUser(res.data.user);
        }
      } catch {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("userToken");
        localStorage.removeItem("user");
        setIsAdmin(false);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const logout = async () => {
    try {
      await API.post("/users/logout");
    } catch {
      // network error aaye tab bhi frontend logout hona chahiye
    } finally {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("userToken");
      localStorage.removeItem("user");
      setIsAdmin(false);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, isAdmin, setIsAdmin, loading, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
