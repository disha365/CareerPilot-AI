import { createContext, useState } from "react";

export const JobContext = createContext();

export function JobProvider({ children }) {
  const [jobDescription, setJobDescription] = useState("");

  return (
    <JobContext.Provider
      value={{
        jobDescription,
        setJobDescription,
      }}
    >
      {children}
    </JobContext.Provider>
  );
}