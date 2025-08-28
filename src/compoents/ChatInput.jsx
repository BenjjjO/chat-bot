export default function ChatInput({
  message,
  setMessage,
  handleFileChange,
  sendMessage,
  stopResponse,
  loading,
  theme,
  setTheme,
  clearChats,
}) {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-[#101623] py-3 px-4">
      <div className="flex gap-2 items-center max-w-4xl mx-auto">
        <form
          className="flex w-full bg-[#283045] rounded-full h-14 items-center px-3"
          onSubmit={sendMessage}
        >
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
  );
}
