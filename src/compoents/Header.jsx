export default function Header() {
  return (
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
  );
}
