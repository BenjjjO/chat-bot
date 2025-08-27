import React, { useState, useEffect, useRef } from "react";

const API_KEY = "YOUR_API_KEY"; // 🔒 move this to .env
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

export default function ChatApp() {
  const [theme, setTheme] = useState(
    localStorage.getItem("themeColor") === "light_mode" ? "light" : "dark"
  );
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [controller, setController] = useState(null);

  const containerRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("light-theme", theme === "light");
    localStorage.setItem("themeColor", theme === "light" ? "light_mode" : "dark_mode");
  }, [theme]);

  const scrollToBottom = () => {
    setTimeout(() => {
      containerRef.current?.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 100);
  };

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

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!message || loading) return;

    const userMsg = { role: "user", text: message, file };
    setChats((prev) => [...prev, userMsg]);
    setMessage("");
    setFile(null);
    setLoading(true);

    const history = [
      ...chats.map((c) => ({ role: c.role, parts: [{ text: c.text }] })),
      {
        role: "user",
        parts: [
          { text: message },
          ...(file ? [{ inline_data: { data: file.data, mime_type: file.mime_type } }] : []),
        ],
      },
    ];

    const newController = new AbortController();
    setController(newController);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: history }),
        signal: newController.signal,
      });
      const data = await res.json();
      const responseText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text?.replace(/\*\*([^*]+)\*\*/g, "$1").trim() ||
        "No response";

      setChats((prev) => [...prev, { role: "bot", text: responseText }]);
      scrollToBottom();
    } catch (err) {
      setChats((prev) => [...prev, { role: "bot", text: `Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  const stopResponse = () => {
    controller?.abort();
    setLoading(false);
  };

  const clearChats = () => setChats([]);

  return (
    <div className={theme === "light" ? "bg-gray-100 text-gray-900" : "bg-[#101623] text-[#edf3ff]"}>
      {/* Header */}
      {!chats.length && (
        <header className="max-w-4xl mx-auto px-4 mt-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-500 text-transparent bg-clip-text">
            Hello, there
          </h1>
          <h4 className="text-2xl text-[#97a7ca] -mt-1">
            How can I help{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-500 text-transparent bg-clip-text">
              you
            </span>{" "}
            today
          </h4>
        </header>
      )}

      {/* Suggestions */}
      {!chats.length && (
        <ul className="flex gap-4 mt-10 px-4 max-w-4xl mx-auto overflow-x-auto snap-x">
          {[
            "Design a home office setup for remote work under $500.",
            "How can I level up my web development expertise in 2025?",
            "Suggest some useful tools for debugging JavaScript code.",
            "Create a React JS component for the simple todo list app.",
          ].map((text, i) => (
            <li
              key={i}
              onClick={() => setMessage(text)}
              className="p-4 w-56 flex flex-col justify-between rounded-xl bg-[#283045] cursor-pointer hover:bg-[#333e58] snap-center"
            >
              <p className="text-base">{text}</p>
              <span className="w-10 h-10 flex items-center justify-center mt-6 rounded-full bg-[#101623] material-symbols-rounded">
                {["draw", "lightbulb", "explore", "code_blocks"][i]}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Chats */}
      <div
        className="flex flex-col gap-4 max-w-4xl mx-auto px-4 mt-6 overflow-y-auto h-[70vh]"
        ref={containerRef}
      >
        {chats.map((c, i) => (
          <div key={i} className={c.role === "user" ? "flex flex-col items-end" : "flex gap-2 items-start"}>
            {c.role === "user" ? (
              <>
                <p className="bg-[#283045] px-4 py-2 rounded-lg rounded-br-sm max-w-[75%]">{c.text}</p>
                {c.file &&
                  (c.file.isImage ? (
                    <img
                      src={`data:${c.file.mime_type};base64,${c.file.data}`}
                      alt="attachment"
                      className="mt-2 max-w-[50%] rounded-lg"
                    />
                  ) : (
                    <p className="mt-2 flex items-center gap-2 bg-[#283045] px-3 py-2 rounded-lg">
                      📄 {c.file.fileName}
                    </p>
                  ))}
              </>
            ) : (
              <>
                <img
                  src="/gemini.svg"
                  alt="bot"
                  className="w-10 h-10 rounded-full p-1 bg-[#283045] border border-[#333e58]"
                />
                <p className="bg-[#283045] px-4 py-2 rounded-lg">{c.text}</p>
              </>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex gap-2 items-start">
            <img
              src="/gemini.svg"
              alt="loading"
              className="w-10 h-10 rounded-full p-1 bg-[#283045] border border-[#333e58] animate-spin"
            />
            <p className="bg-[#283045] px-4 py-2 rounded-lg">Just a sec...</p>
          </div>
        )}
      </div>

      {/* Prompt Input */}
      <div className="fixed bottom-0 left-0 w-full bg-[#101623] py-3 px-4">
        <div className="flex gap-2 items-center max-w-4xl mx-auto">
          <form className="flex w-full bg-[#283045] rounded-full h-14 items-center px-3" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Ask Gemini"
              className="flex-1 bg-transparent outline-none px-3"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <div className="flex items-center gap-2">
              <input type="file" id="file-input" onChange={handleFileChange} hidden />
              <button
                type="button"
                onClick={() => document.getElementById("file-input").click()}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#333e58] material-symbols-rounded"
              >
                attach_file
              </button>
              {loading ? (
                <button
                  type="button"
                  onClick={stopResponse}
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#333e58] material-symbols-rounded text-red-500"
                >
                  stop_circle
                </button>
              ) : (
                <button className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white material-symbols-rounded">
                  arrow_upward
                </button>
              )}
            </div>
          </form>

          <button
            className="w-12 h-12 rounded-full flex items-center justify-center bg-[#283045] hover:bg-[#333e58] material-symbols-rounded"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "dark_mode" : "light_mode"}
          </button>
          <button
            className="w-12 h-12 rounded-full flex items-center justify-center bg-[#283045] hover:bg-[#333e58] material-symbols-rounded"
            onClick={clearChats}
          >
            delete
          </button>
        </div>
        <p className="text-center text-sm text-gray-400 mt-2">
          Gemini can make mistakes, so double-check it.
        </p>
      </div>
    </div>
  );
}
