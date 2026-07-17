import { useState, useContext } from "react";
import api from "../services/api";
import { JobContext } from "../context/JobContext";

function JobDescriptionAnalyzer() {
  const { setJobDescription: setSharedJobDescription } =
    useContext(JobContext);

  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      alert("Please paste a job description.");
      return;
    }

    try {
      setLoading(true);
      setResult(null);

      const res = await api.post("/analyze-job", {
        job_description: jobDescription,
      });

      // Save job description in Context
      setSharedJobDescription(jobDescription);

      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Analysis failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="bg-white rounded-2xl shadow-md p-10">
        <h2 className="text-4xl font-bold text-center text-gray-900">
          Analyze Job Description
        </h2>

        <p className="text-gray-600 text-center mt-4 max-w-3xl mx-auto">
          Paste any job description below and CareerPilot AI will compare it
          with your resume to identify missing skills, estimate your ATS score,
          and recommend improvements.
        </p>

        <div className="mt-10">
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            Job Description
          </label>

          <textarea
            rows="10"
            placeholder="Paste the complete job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="w-full border-2 border-gray-300 rounded-xl p-5 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
          />

          <div className="flex justify-center mt-8">
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300 text-white px-8 py-3 rounded-lg font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? "Analyzing..." : "Analyze Job Description"}
            </button>
          </div>
        </div>

        {result && (
          <div className="mt-10 bg-green-50 border border-green-200 rounded-xl p-6">
            <h3 className="text-2xl font-bold text-green-700">
              Analysis Complete ✅
            </h3>

            <div className="mt-6">
              <h4 className="text-lg font-semibold text-gray-800">
                Required Skills
              </h4>

              <div className="flex flex-wrap gap-3 mt-3">
                {result.required_skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-600 text-white px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-lg font-semibold text-gray-800">
                Keywords
              </h4>

              <div className="flex flex-wrap gap-3 mt-3">
                {result.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="bg-green-600 text-white px-3 py-1 rounded-full"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-lg font-semibold text-gray-800">
                Experience Required
              </h4>

              <p className="text-gray-700 mt-2">
                {result.experience}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default JobDescriptionAnalyzer;