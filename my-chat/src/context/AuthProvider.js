import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";

// Create Authentication Context
const AuthContext = createContext(null);

// Custom Hook to Use Auth
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
      throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
  };
  
  

 const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is logged in on app load
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/user/profile`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` }
                });
                setUser(response.data.user);
            } catch (error) {
                console.log("User not authenticated:", error);
            }
            setLoading(false);
        };
        checkAuth();
    }, []);

    // Login Function (Navigate will be passed from component)
    const login = async (token, navigate) => {
        try {
            const response = await axios.post(`http://localhost:8080/auth/google`, { token });
            setUser(response.data.user);
            localStorage.setItem("accessToken", response.data.accessToken);
            navigate("/profile");  // Now navigate is passed from a component
        } catch (error) {
            console.error("Login failed:", error);
        }
    };

    // Logout Function (Navigate will be passed from component)
    const logout = async (navigate) => {
        try {
            await axios.post(`http://localhost:8080/auth/logout`);
            setUser(null);
            localStorage.removeItem("accessToken");
            navigate("/");  // Now navigate is passed from a component
        } catch (error) {
            console.error("❌ Logout failed:", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};


export default AuthProvider;