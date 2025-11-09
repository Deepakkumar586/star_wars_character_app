import { createContext, useState, useEffect, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("mockUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState(localStorage.getItem("mockToken") || null);
  const [tokenExpiry, setTokenExpiry] = useState(
    parseInt(localStorage.getItem("mockTokenExpiry")) || null
  );

  
  useEffect(() => {
    if (token && tokenExpiry) {
      if (Date.now() > tokenExpiry) {
        logout(); 
      }
    }
  }, []);


  useEffect(() => {
    if (!token) return;

    const refreshInterval = setInterval(() => {
      if (Date.now() < tokenExpiry) {
        const newToken = "mock-jwt-token-" + Date.now();
        const newExpiry = Date.now() + 1000 * 60 * 5; 
        setToken(newToken);
        setTokenExpiry(newExpiry);
        localStorage.setItem("mockToken", newToken);
        localStorage.setItem("mockTokenExpiry", newExpiry.toString());
        console.log(" Silent token refreshed");
      } else {
        logout();
      }
    }, 1000 * 60 * 5);

    return () => clearInterval(refreshInterval);
  }, [token, tokenExpiry]);

  
  const login = (username, password) => {
    if (username === "deepak" && password === "1234") {
      const mockToken = "mock-jwt-token-" + Date.now();
      const expiryTime = Date.now() + 1000 * 60 * 5; 

      localStorage.setItem("mockToken", mockToken);
      localStorage.setItem("mockTokenExpiry", expiryTime.toString());
      localStorage.setItem(
        "mockUser",
        JSON.stringify({ name: "Deepak Kumar", username })
      );

      setUser({ name: "Deepak Kumar", username });
      setToken(mockToken);
      setTokenExpiry(expiryTime);
      return true;
    }
    return false;
  };


  const logout = () => {
    setUser(null);
    setToken(null);
    setTokenExpiry(null);
    localStorage.removeItem("mockUser");
    localStorage.removeItem("mockToken");
    localStorage.removeItem("mockTokenExpiry");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
