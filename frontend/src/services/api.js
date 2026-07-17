import axios from "axios";

const api = axios.create({
  baseURL: "https://careerpilot-ai-s30x.onrender.com",
});

// Resume APIs
export const uploadResume = (formData) =>
  api.post("/upload-resume", formData);

export const getResumes = () =>
  api.get("/resumes");

// Job APIs
export const analyzeJob = (jobDescription) =>
  api.post("/analyze-job", {
    job_description: jobDescription,
  });

export const calculateMatch = (jobDescription) =>
  api.post("/match", {
    job_description: jobDescription,
  });

// Application APIs
export const getApplications = () =>
  api.get("/applications");

export const addApplication = (application) =>
  api.post("/applications", application);

export const updateApplication = (id, status) =>
  api.put(`/applications/${id}`, {
    status,
  });

export const deleteApplication = (id) =>
  api.delete(`/applications/${id}`);

// Dashboard
export const getDashboardStats = () =>
  api.get("/dashboard-stats");

export default api;