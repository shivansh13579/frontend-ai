import { Check, Copy } from "lucide-react";
import { useState } from "react";

const ScriptCard = ({ script }) => {
  const [copied, setCopied] = useState(false);

  if (!script) return null;

  const copyScript = async () => {
    const text = `
HOOK:
${script.script.hook}

BODY:
${script.script.body}

CTA:
${script.script.cta}
`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="mt-8 backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Generated Script 🎬</h2>

        <button
          onClick={copyScript}
          className={`
    flex items-center gap-2 px-5 py-3 rounded-xl
    transition-all duration-300 font-semibold
    ${copied ? "bg-green-500 scale-110" : "bg-cyan-500 hover:bg-cyan-400"}
  `}
        >
          {copied ? (
            <>
              <Check size={18} />
              Copied!
            </>
          ) : (
            <>
              <Copy size={18} />
              Copy
            </>
          )}
        </button>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-cyan-400 font-bold mb-2">🎯 Hook</h3>

          <p className="text-gray-200 leading-8">{script.script.hook}</p>
        </div>

        <div>
          <h3 className="text-cyan-400 font-bold mb-2">📖 Body</h3>

          <p className="text-gray-200 leading-8 whitespace-pre-line">
            {script.script.body}
          </p>
        </div>

        <div>
          <h3 className="text-cyan-400 font-bold mb-2">📢 CTA</h3>

          <p className="text-gray-200">{script.script.cta}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {script.hashtags?.split(",").map((tag, index) => (
            <span
              key={index}
              className="bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <div>
          <h3 className="text-cyan-400 font-bold mb-4">🌍 Sources</h3>

          <div className="space-y-3">
            {script.sources?.map((source, index) => (
              <a
                key={index}
                href={source}
                target="_blank"
                rel="noreferrer"
                className="block bg-black/20 p-4 rounded-xl hover:bg-black/30 transition break-all text-sm text-gray-300"
              >
                {source}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScriptCard;
