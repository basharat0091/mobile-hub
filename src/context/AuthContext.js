
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const router = useRouter();

  // Check login session
  useEffect(() => {
    const currentUser = localStorage.getItem("techmobile_session");

    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  // Signup
  const signup = (name, email, password) => {
    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    // Save registered account
    localStorage.setItem(
      "techmobile_registered_user",
      JSON.stringify(newUser)
    );

    // Create login session
    const sessionUser = {
      name: newUser.name,
      email: newUser.email,
    };

    localStorage.setItem(
      "techmobile_session",
      JSON.stringify(sessionUser)
    );

    setUser(sessionUser);
    router.push("/account");
  };

  // Login
  const login = (email, password) => {
    const savedAccount = localStorage.getItem(
      "techmobile_registered_user"
    );

    if (!savedAccount) return false;

    const account = JSON.parse(savedAccount);

    if (
      account.email === email.trim().toLowerCase() &&
      account.password === password
    ) {
      const sessionUser = {
        name: account.name,
        email: account.email,
      };

      localStorage.setItem(
        "techmobile_session",
        JSON.stringify(sessionUser)
      );

      setUser(sessionUser);
      router.push("/account");

      return true;
    }

    return false;
  };

  // Logout
  const logout = () => {
    // Only remove login session
    localStorage.removeItem("techmobile_session");

    setUser(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be inside AuthProvider");
  }

  return context;
};
