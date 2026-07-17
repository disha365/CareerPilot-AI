function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-md border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white w-10 h-10 rounded-xl flex items-center justify-center text-xl">
            🚀
          </div>

          <h1 className="text-2xl font-extrabold text-gray-800">
            <span className="text-blue-600">CareerPilot</span> AI
          </h1>
        </div>

        <div className="flex items-center gap-6">

          <button className="font-medium text-gray-600 hover:text-blue-600 transition">
            Dashboard
          </button>

          <button className="font-medium text-gray-600 hover:text-blue-600 transition">
            Resume
          </button>

          <button className="font-medium text-gray-600 hover:text-blue-600 transition">
            Applications
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;