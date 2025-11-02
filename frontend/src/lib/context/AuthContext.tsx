/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { LocalStorageService } from "../../lib/utils/localStorage";

interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (
    email: string,
    password: string,
    name?: string
  ) => Promise<{ success: any; message: any; data: any }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: any }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // Load from localStorageService instead of direct localStorage
  useEffect(() => {
    const storedToken = LocalStorageService.getItem<string>("token");
    const storedUser = LocalStorageService.getItem<User>("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(storedUser);
    }
  }, []);

  // Use LocalStorageService in login
  const login = async (email: string, password: string, name?: string) => {
    try {
      setLoading(true);
      const res = await axios.post(`${backendUrl}/api/auth/register-or-login`, {
        email,
        password,
        name,
      });

      const { accessToken: token, user, message, success } = res.data.data;
      setToken(token);
      setUser(user);

      // Save with your utility
      LocalStorageService.setItem("token", token);
      LocalStorageService.setItem("user", user);

      return { success, message, data: user };
    } catch (error: any) {
      console.error("Login/Register failed:", error.response?.data || error);
      throw "Invalid Credentials";
    } finally {
      setLoading(false);
    }
  };

  // Use LocalStorageService in logout
  const logout = () => {
    setUser(null);
    setToken(null);
    LocalStorageService.removeItem("token");
    LocalStorageService.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for accessing AuthContext
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
