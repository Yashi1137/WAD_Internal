import { useState } from "react";
import "../css/register.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email) {
      setMessage("Please enter both name and email.");
      return;
    }
    if (!email.includes("@")) {
      setMessage("Please enter a valid email.");
      return;
    }
    setMessage("Registration successful");
  };

  return (
    <section className="auth-box">
      <h2>Register</h2>
      <label>
        Name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Name"
        />
      </label>
      <label>
        Email
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Email"
        />
      </label>
      <button type="button" onClick={handleSubmit}>
        Create account
      </button>
      {message && <div className="message">{message}</div>}
    </section>
  );
}
