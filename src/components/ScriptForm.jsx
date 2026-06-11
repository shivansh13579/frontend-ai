import { useState } from "react";

const ScriptForm = ({ onGenerate, loading }) => {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("investigative");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!topic.trim()) return;

    onGenerate({ topic, tone });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="backdrop-blur-xl bg-white/10 border border-white/10 p-6 rounded-3xl shadow-2xl space-y-5"
    >
      <div>
        <label className="block mb-2 text-sm text-gray-300">Topic</label>

        <input
          type="text"
          placeholder="India vs Iran tensions..."
          className="w-full bg-black/20 border border-white/10 rounded-xl p-4 outline-none focus:border-cyan-400"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>

      <div>
        <label className="block mb-2 text-sm text-gray-300">Tone</label>

        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="w-full bg-black/20 border border-white/10 rounded-xl p-4 outline-none focus:border-cyan-400"
        >
          <option value="investigative">Investigative</option>
          <option value="emotional">Emotional</option>
          <option value="bold">Bold</option>
        </select>
      </div>

      <button
        disabled={loading}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 py-4 rounded-xl font-semibold hover:scale-[1.02] transition-all duration-300"
      >
        {loading ? "Generating..." : "Generate Script 🚀"}
      </button>
    </form>
  );
};

export default ScriptForm;
