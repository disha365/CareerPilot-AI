import { useContext, useState } from "react";
import api from "../services/api";
import { JobContext } from "../context/JobContext";

function MatchScore() {
  const { jobDescription } = useContext(JobContext);

  const [loading, setLoading] = useState(false);
  const [matchResult, setMatchResult] = useState(null);

  const handleMatch = async () => {
    if (!jobDescription.trim()) {
      alert("Please analyze a job description first.");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/match", {
        job_description: jobDescription,
      });

      setMatchResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to calculate match score.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="bg-white rounded-2xl shadow-md p-10">

        <h2 className="text-4xl font-bold text-center text-gray-900">
          Resume Match Score
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
          Compare your uploaded resume with the analyzed job description.
        </p>

        <div className="flex justify-center mt-8">
          <button
            onClick={handleMatch}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold disabled:bg-gray-400"
          >
            {loading ? "Calculating..." : "Calculate Match Score"}
          </button>
        </div>

        {matchResult && (
          <>
            <div className="flex justify-center mt-10">
              <div className="text-7xl font-bold text-blue-600">
                {matchResult.match_percentage}%
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-5 mt-8 overflow-hidden">
              <div
                className="bg-blue-600 h-5 rounded-full transition-all duration-700"
                style={{
                  width: `${matchResult.match_percentage}%`,
                }}
              ></div>
            </div>

            <div className="mt-10">

              <h3 className="text-2xl font-bold text-green-700">
                ✅ Matching Skills
              </h3>

              <div className="flex flex-wrap gap-3 mt-4">
                {matchResult.matching_skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-green-600 text-white px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>

            <div className="mt-10">

              <h3 className="text-2xl font-bold text-red-600">
                ❌ Missing Skills
              </h3>

              <div className="flex flex-wrap gap-3 mt-4">
                {matchResult.missing_skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-red-600 text-white px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>

            <div className="mt-10">

              <h3 className="text-2xl font-bold text-blue-700">
                ⭐ Extra Skills
              </h3>

              <div className="flex flex-wrap gap-3 mt-4">
                {matchResult.extra_skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-600 text-white px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>

          </>
        )}

      </div>
    </section>
  );
}

export default MatchScore;