function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-12 text-center">

        <h2 className="text-3xl font-bold">
          CareerPilot AI
        </h2>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          An AI-powered career assistant that helps job seekers analyze resumes,
          compare job descriptions, calculate ATS scores, and manage job
          applications from one dashboard.
        </p>

        <div className="flex justify-center gap-8 mt-8 text-lg">
          <a
            href="#"
            className="hover:text-blue-400 transition"
          >
            GitHub
          </a>

          <a
            href="#"
            className="hover:text-blue-400 transition"
          >
            LinkedIn
          </a>
        </div>

        <hr className="my-8 border-gray-700" />

        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} CareerPilot AI. Built with React,
          FastAPI and ❤️.
        </p>

      </div>

    </footer>
  );
}

export default Footer;