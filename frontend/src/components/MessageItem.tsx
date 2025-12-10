import type { Message } from "../types";

type Props = {
  msg: Message;
  self: boolean;
};


export default function MessageItem({ msg, self }: Props) {
  const created = msg.createdAt ? new Date(msg.createdAt): new Date();
  return (
    <div className={`message-row ${self ? "you" : ""}`}>
      <div className="meta-line">
        {msg.username} • {created.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit"})}
      </div>

      <div className={`bubble ${self ? "you" : "other"}`}>
        {msg.text && <div>{msg.text}</div>}
        {msg.imageUrl && (
          <img
            src={msg.imageUrl}
            className="msg-image"
            alt="attachment"
          />
        )}
      </div>
    </div>
  );
}
