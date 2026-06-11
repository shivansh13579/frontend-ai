import { useEffect, useState } from "react";
import { getHistory } from "../services/api";

const History = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    getHistory().then(setData);
  }, []);

  return (
    <div className="min-h-screen px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">History 📜</h1>

        <div className="grid gap-6">
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-2xl p-6"
            >
              <h2 className="text-xl font-bold mb-3">{item.topic}</h2>

              <p className="text-gray-300 line-clamp-3">{item.script.hook}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default History;
