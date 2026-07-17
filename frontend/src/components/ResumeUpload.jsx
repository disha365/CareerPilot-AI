import { useState } from "react";
import api from "../services/api";

function ResumeUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a PDF file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setLoading(true);

      const res = await api.post("/upload-resume", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResponse(res.data);
    } catch (error) {
      console.error(error);
      alert("Upload failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="bg-white rounded-2xl shadow-md p-10">

        <h2 className="text-4xl font-bold text-center text-gray-900">
          Upload Resume
        </h2>

        <p className="text-gray-600 text-center mt-4 max-w-3xl mx-auto">
          Upload your resume in PDF format. CareerPilot AI will analyze it,
          extract your skills, calculate your ATS score, and recommend
          improvements.
        </p>

        <div className="mt-10 border-2 border-dashed border-blue-300 bg-blue-50 rounded-2xl p-12 text-center">

          <p className="text-xl font-semibold text-gray-700">
            📄 Drag & Drop Resume Here
          </p>

          <p className="my-5 text-gray-500">OR</p>

          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="mb-5"
          />

          <br />

          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold"
          >
            {loading ? "Uploading..." : "Upload Resume"}
          </button>

          <p className="mt-5 text-sm text-gray-500">
            Supported format: PDF (Maximum size: 5 MB)
          </p>

        </div>

        {response && (
          <div className="mt-10 bg-green-100 rounded-xl p-6">

            <h3 className="text-2xl font-bold text-green-700">
              Resume Uploaded Successfully ✅
            </h3>

            <p className="mt-4">
              <strong>Filename:</strong> {response.filename}
            </p>

            <p className="mt-4 font-semibold">
              Extracted Skills:
            </p>

            <div className="flex flex-wrap gap-3 mt-3">
              {response.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-600 text-white px-3 py-1 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

export default ResumeUpload;