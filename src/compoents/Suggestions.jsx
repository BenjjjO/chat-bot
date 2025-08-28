export default function Suggestions({ setMessage }) {
  const suggestions = [
    "Design a home office setup for remote work under $500.",
    "How can I level up my web development expertise in 2025?",
    "Suggest some useful tools for debugging JavaScript code.",
    "Create a React JS component for the simple todo list app.",
  ];

  const icons = ["draw", "lightbulb", "explore", "code_blocks"];

  return (
    <ul className="flex gap-4 mt-10 px-4 max-w-4xl mx-auto overflow-x-auto snap-x">
      {suggestions.map((text, i) => (
        <li
          key={i}
          onClick={() => setMessage(text)}
          className="p-4 w-56 flex flex-col justify-between rounded-xl bg-[#283045] cursor-pointer hover:bg-[#333e58] snap-center"
        >
          <p className="text-base">{text}</p>
          <span className="w-10 h-10 flex items-center justify-center mt-6 rounded-full bg-[#101623] material-symbols-rounded">
            {icons[i]}
          </span>
        </li>
      ))}
    </ul>
  );
}
