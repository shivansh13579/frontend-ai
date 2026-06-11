import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Script AI ⚡
        </h1>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={`transition ${
              location.pathname === "/"
                ? "text-cyan-400"
                : "text-gray-300 hover:text-white"
            }`}
          >
            Home
          </Link>

          <Link
            to="/history"
            className={`transition ${
              location.pathname === "/history"
                ? "text-cyan-400"
                : "text-gray-300 hover:text-white"
            }`}
          >
            History
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
