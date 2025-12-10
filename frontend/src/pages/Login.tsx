import { useState } from "react";

type LoginProps = {
  onLogin: (username: string) => void;
};

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");

  const handleLogin = () => {
    if (!username.trim()) return;
    onLogin(username.trim());
  };

  return (
    <div className="login-container">
      <h2>Welcome to SessionS Group Chat</h2>

      <input className="login-input"
        type="text"
        placeholder="Enter a username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={handleLogin} className="login-btn">
        Login to Continue
      </button>
    </div>
  );
}
