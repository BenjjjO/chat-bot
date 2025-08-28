import React, { useState, useEffect } from "react";
import useGemini from "./hooks/useGemini";

import Header from "./compoents/Header";
import Suggestions from "./compoents/Suggestions";
import ChatList from "./components/ChatList";
import ChatInput from "./components/ChatInput";

export default function ChatApp() {
  const [theme, setTheme] = useState(
    localStorage.getItem("themeColor") === "light_mode" ? "light" : "dark"
  );
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);

  const { chats, loading, sendMessage, stopResponse, clearChats, containerRef } = useGemini();

  useEffect(() => {
    document.body.classList.toggle("light-theme", theme === "light");
    localStorage.setItem("themeColor", theme === "light" ? "light_mode" : "dark_mode");
  }, [theme]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setFile({
        fileName: selectedFile.name,
        data: ev.target.result.split(",")[1],
        mime_type: selectedFile.type,
        isImage: selectedFile.type.startsWith("image/"),
      });
    };
    reader.readAsDataURL(selectedFile);
  };

const handleSend = (e) => {
  e.preventDefault();
  if (!message.trim() && !file) return;
  sendMessage(message, file);
  setMessage("");
  setFile(null);
};

  return (
    <div className={theme === "light" ? "bg-gray-100 text-gray-900" : "bg-[#101623] text-[#edf3ff]"}>
      {!chats.length && <Header />}
      {!chats.length && <Suggestions setMessage={setMessage} />}

      <ChatList chats={chats} loading={loading} containerRef={containerRef} />

      <ChatInput
        message={message}
        setMessage={setMessage}
        handleFileChange={handleFileChange}
        sendMessage={handleSend}
        stopResponse={stopResponse}
        loading={loading}
        theme={theme}
        setTheme={setTheme}
        clearChats={clearChats}
      />
    </div>
  );
}
