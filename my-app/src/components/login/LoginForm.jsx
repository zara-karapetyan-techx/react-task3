import { useState } from "react";
import { useUser } from "../../context/UserContext";
import { User } from "lucide-react";
import { Mail } from "lucide-react";

import "./LoginForm.css";

export default function LoginForm() {
  const { handleLogin } = useUser();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    if (!username.trim() || !email.trim()) return;
    handleLogin({ username: username.trim(), email: email.trim() });
  }

  return (
    <main className="center">
      <div className="card login">
        <h1>Welcome Back</h1>
        <p className="muted">Sign in to access your personal dashboard</p>

        <form onSubmit={onSubmit} className="form">
          <label>
            <span>
              <User size={16} />
              Username
            </span>
            <input
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>

          <label>
            <span>
              <Mail
                size={16}
                style={{ marginRight: "4px", marginTop: "1px" }}
              />
              Email
            </span>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <button className="btnLogin" type="submit">
            Sign In <span></span>
          </button>
        </form>
      </div>
    </main>
  );
}
