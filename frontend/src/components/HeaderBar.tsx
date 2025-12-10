type Props = {
  username: string;
  onLogout: ()=> void;
};

export default function HeaderBar({ username, onLogout }: Props) {
  
  return(
    <div className="chat-header">
    <div className="chat-header-title">
      <span>Session Global Chat</span>
      <span>real-time demo chat</span>
    </div>

    <div className="chat-header-right">
      <span className="badge-user">{username}</span>
      
      <button className="btn btn-danger" onClick={onLogout}>
        Logout
      </button>
    </div>
  </div>
  );
}