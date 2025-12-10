/*
 * MessageInput component
 * Handles text entry and optional image attach.
 * Uploads image (if any) then calls API to send message.
 */

import React, { useRef, useState } from "react";
//import type { Message } from "../types";

type Props = {
  onSend: (text?: string, file?: File | null) => Promise<void> | void;
};

export default function MessageInput({ onSend }: Props) {
  const [text, setText] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const canSend = text.trim().length > 0 || file !== null;
  const fileRef = useRef<HTMLInputElement | null>(null);

  const chooseFile = () => fileRef.current?.click();

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    // quick client-side size check (2MB)
    if (f.size > 2 * 1024 * 1024) {
      alert("Image too large. Max 2MB recommended.");
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleSend = async () => {
    if (!canSend) return;
    await onSend(text.trim() || undefined, file);
    setText("");
    clearFile();
  };

  // function onTyping() {
  //   throw new Error("Function not implemented.");
  // }

  return (
    <>
      {preview && (
        <div className="preview-wrapper">
          <img src={preview} alt="preview" className="preview-image" />
          <div className="preview-actions">
            <button className="btn btn-ghost" onClick={clearFile}>Remove img</button>
          </div>
        </div>
      )}

      <div className="input-bar">

        <button className="attach-btn" onClick={chooseFile} title="Attach image">📎</button>

        <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={onFileChange} />
        <input
          className="input-field"
          placeholder="Type ur message..."
          value={text}
          onChange={(e) => { setText(e.target.value);
          }}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        
        <button 
          className={`send-btn ${!canSend ? "send-btn-disabled" : ""}`}
          onClick={handleSend}
          disabled={!canSend}
          title={canSend ? "Send" : "Type a message to send"}
         >
          ➤
        </button>
      </div>
    </>
  );
}
