import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import Dashboard from "../components/Dashboard";
import ResumeUpload from "../components/ResumeUpload";
import JobDescriptionAnalyzer from "../components/JobDescriptionAnalyzer";
import MatchScore from "../components/MatchScore";
import ApplicationTracker from "../components/ApplicationTracker";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <FeatureCard />

      <Dashboard />

      <ResumeUpload />

      <JobDescriptionAnalyzer />

      <MatchScore />

      <ApplicationTracker />

      <Footer />
    </>
  );
}

export default Home;