import { useEffect, useState } from "react";
import { UserContext } from "./context/UserContext";
import Header from "./components/header/Header";
import LoginForm from "./components/login/LoginForm";
import Dashboard from "./components/dashboard/Dashboard";
import { loadUser, saveUser } from "./utils/storage";
import "@fontsource/inter/400.css";

import "./index.css";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const existing = loadUser();
    if (existing) {
      setCurrentUser(existing);
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    saveUser(currentUser);
  }, [currentUser]);

  function handleLogin({ username, email }) {
    const user = {
      username,
      email,
      verified: true,
      lastLogin: new Date().toISOString(),
    };
    setCurrentUser(user);
    setIsLoggedIn(true);
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setCurrentUser(null);
    saveUser(null);
  }

  const ctxValue = { isLoggedIn, currentUser, handleLogin, handleLogout };

  return (
    <UserContext.Provider value={ctxValue}>
      <Header />
      {!isLoggedIn ? <LoginForm /> : <Dashboard />}
    </UserContext.Provider>
  );
}
