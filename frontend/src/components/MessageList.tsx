import React, { forwardRef, useEffect } from "react";
import MessageItem from "./MessageItem";
import type { Message } from "../types";


type Props = {
  messages: Message[];
  currentUser: string;
};

// forwardRef so parent can scroll to bottom or call focus
const MessageList = forwardRef<HTMLDivElement, Props>(({ messages, currentUser }, ref) => {
  // auto-scroll to bottom when messages change (safer to let parent handle if needed)
  useEffect(() => {
    // slight slow to allow rendering and image load
    const t = setTimeout(() => {
      if (ref && typeof ref !== "function") {
        const el = (ref as React.RefObject<HTMLDivElement>).current;
        if (el) el.scrollTop = el.scrollHeight;
      }
    }, 60);
    return () => clearTimeout(t);
  }, [messages, ref]);

  return (
    <div className="messages" ref={ref as any}>
      {messages.length === 0 ? (
        <div className="empty-state">
          No msgs yet. Lets start convo...
        </div>
      ) :(
        messages.map((m) => (
          <MessageItem 
            key={m._id ?? m.createdAt ?? Math.random().toString()}
            msg={m}
            self={m.username === currentUser}
            />
        ))
      )}
    </div>
  );
});

export default MessageList;
