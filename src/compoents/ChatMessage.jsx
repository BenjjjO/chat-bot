export default function ChatMessage({ chat }) {
  if (chat.role === "user") {
    return (
      <div className="flex flex-col items-end">
        <p className="bg-[#283045] px-4 py-2 rounded-lg rounded-br-sm max-w-[75%]">
          {chat.text}
        </p>
        {chat.file &&
          (chat.file.isImage ? (
            <img
              src={`data:${chat.file.mime_type};base64,${chat.file.data}`}
              alt="attachment"
              className="mt-2 max-w-[50%] rounded-lg"
            />
          ) : (
            <p className="mt-2 flex items-center gap-2 bg-[#283045] px-3 py-2 rounded-lg">
              📄 {chat.file.fileName}
            </p>
          ))}
      </div>
    );
  }

  return (
    <div className="flex gap-2 items-start">
      <img
        src="/gemini.svg"
        alt="bot"
        className="w-10 h-10 rounded-full p-1 bg-[#283045] border border-[#333e58]"
      />
      <p className="bg-[#283045] px-4 py-2 rounded-lg">{chat.text}</p>
    </div>
  );
}
