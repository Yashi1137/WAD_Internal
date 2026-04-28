import { useState } from "react";
import "../css/login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!username || !password) {
      setMessage("Please enter both username and password.");
      return;
    }
    setMessage("Login successful");
  };

  return (
    <section className="auth-box">
      <h2>Login</h2>
      <label>
        Username
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          type="text"
          placeholder="Username"
        />
      </label>
      <label>
        Password
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
        />
      </label>
      <button type="button" onClick={handleSubmit}>
        Sign in
      </button>
      {message && <div className="message">{message}</div>}
    </section>
  );
}
