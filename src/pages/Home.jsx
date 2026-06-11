import { useState } from "react";
import ScriptForm from "../components/ScriptForm";
import ScriptCard from "../components/ScriptCard";
import { generateScript } from "../services/api";

const Home = () => {
  const [script, setScript] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (data) => {
    try {
      setLoading(true);

      const res = await generateScript(data);

      setScript(res);
    } catch (err) {
      console.error(err);
      alert("Failed to generate script");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black mb-4 leading-tight">
            AI Reel Script Generator 🎬
          </h1>

          <p className="text-gray-400 text-lg">
            Generate cinematic viral scripts using AI + real-time research
          </p>
        </div>

        <ScriptForm onGenerate={handleGenerate} loading={loading} />

        {loading && (
          <div className="text-center mt-8 text-cyan-400 animate-pulse">
            AI is generating cinematic script...
          </div>
        )}

        <ScriptCard script={script} />
      </div>
    </div>
  );
};

export default Home;
