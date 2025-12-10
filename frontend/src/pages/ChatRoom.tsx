/*
 * frontend/src/pages/ChatRoom.tsx
 * Main chat page: loads messages, connects to socket.io, and renders MessageList + MessageInput.
 * Simple global room design for the assignment (no auth).
 */

import React, { useEffect, useRef, useState } from "react";
import HeaderBar from "../components/HeaderBar";
import MessageList from "../components/MessageList";
import MessageInput from "../components/MessageInput";
import type { Message } from "../types";
import { fetchMessages, postMessage, uploadImage } from "../services/api";
import { io, Socket } from "socket.io-client";

type Props = {
  username: string;
  onLogout: () => void;
};

export default function ChatRoom({ username, onLogout }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const socketRef = useRef<Socket | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // 1) Load old messages from DB
    fetchMessages()
      .then((res: { data: React.SetStateAction<Message[]>; }) => setMessages(res.data))
      .catch((err: any) => console.error("fetchMessages error:", err));

    // 2) Connect socket.io to backend
    const base = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";
    const socket = io(base);
    socketRef.current = socket;

    // Log connect
    socket.on("connect", () => {
      console.log("socket connected:", socket.id);
    });

    // When server broadcasts a new message, add it to list
    socket.on("new_message", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Cleanup when component unmounts
    return () => {
      socket.disconnect();
    };
  }, []);

  // 3) Auto-scroll to bottom whenever messages change
  useEffect(() => {
    const el = listRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  // 4) Send a new message
  const handleSend = async (text?: string, file?: File | null) => {
    let imageUrl: string | undefined;

    // If an image is attached, upload it first
    if (file) {
      const fd = new FormData();
      fd.append("file", file);
      const res = await uploadImage(fd);
      imageUrl = res.data.url;
    }

    // Then tell backend to save + broadcast the message
    await postMessage({ username, text, imageUrl });
    // No need to manually add to state → backend emits 'new_message'
  };

  return (
    <div className="chat-window">
      <HeaderBar username={username} onLogout={onLogout} />
      <div className="chat-main">
        <MessageList
          messages={messages}
          currentUser={username}
          ref={listRef}
        />
        <div className="input-container">
          <MessageInput onSend={handleSend} />
        </div>
      </div>
    </div>
  );
}
