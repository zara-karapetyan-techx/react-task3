import { useUser } from "../../context/UserContext";
import { Sparkles } from "lucide-react";
import { LogOut } from "lucide-react";

import "./Header.css";

export default function Header() {
  const { isLoggedIn, currentUser, handleLogout } = useUser();

  return (
    <header className="header">
      <div className="header-initial">
        <span className="logo">
          <Sparkles />
        </span>
        <h2>Personal Dashboard</h2>
      </div>

      <div className="header-actions">
        {isLoggedIn ? (
          <>
            <span className="welcome">
              Welcome back,<br></br>
              <b>{currentUser?.username}</b>
            </span>
            <button className="btn-logout" onClick={handleLogout}>
              <LogOut size={20} />
              Logout
            </button>
          </>
        ) : (
          <span className="muted">Please log in to access your dashboard</span>
        )}
      </div>
    </header>
  );
}
