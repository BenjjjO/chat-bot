import ChatMessage from "./ChatMessage";

export default function ChatList({ chats, loading, containerRef }) {
  return (
    <div
      className="flex flex-col gap-4 max-w-4xl mx-auto px-4 mt-6 overflow-y-auto h-[70vh]"
      ref={containerRef}
    >
      {chats.map((c, i) => (
        <ChatMessage key={i} chat={c} />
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
  );
}
