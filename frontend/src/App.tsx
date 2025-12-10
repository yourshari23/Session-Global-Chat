import { useState } from "react";
import Login from "./pages/Login";
import ChatRoom from "./pages/ChatRoom";

function App() {
  const [username, setUsername] = useState(
    localStorage.getItem("username") || ""
  );

  //login 
  const handleLogin = (name: string) => {
    localStorage.setItem("username", name);
    setUsername(name);
  };

  //logout
  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername("");
  };

  return (
    <div className="app-root">
      {!username ? (
        <Login onLogin={handleLogin} />
      ) : (
        <ChatRoom username={username} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
