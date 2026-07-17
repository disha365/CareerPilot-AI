function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-100 py-24">

      {/* Background Blur Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-300 rounded-full blur-3xl opacity-20"></div>

      <div className="relative max-w-6xl mx-auto px-6 text-center">

        <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
          AI-Powered Career Assistant
        </span>

        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Land Your
          <span className="text-blue-600"> Dream Job </span>
          Faster 🚀
        </h1>

        <p className="mt-8 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
          Upload your resume, compare it with job descriptions, calculate
          ATS match scores, identify missing skills, and track every
          application—all from one modern dashboard.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

          <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:bg-blue-700 hover:scale-105 transition duration-300">
            Upload Resume
          </button>

          <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-600 hover:text-white transition duration-300">
            Analyze Job
          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;