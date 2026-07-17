import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/api";
import DashboardCard from "./DashboardCard";
import DashboardCharts from "./DashboardCharts";

function Dashboard() {
  const [stats, setStats] = useState({
    total_resumes: 0,
    total_applications: 0,
    applied: 0,
    interview: 0,
    rejected: 0,
    selected: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const res = await getDashboardStats();
      setStats(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <section className="py-16 bg-gray-100">
        <h2 className="text-3xl font-bold text-center">
          Dashboard
        </h2>

        <p className="text-center mt-6 text-gray-500">
          Loading dashboard...
        </p>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-10">
        Dashboard
      </h2>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DashboardCard
          title="Total Resumes"
          value={stats.total_resumes}
          color="#2563eb"
        />

        <DashboardCard
          title="Applications"
          value={stats.total_applications}
          color="#10b981"
        />

        <DashboardCard
          title="Applied"
          value={stats.applied}
          color="#f59e0b"
        />

        <DashboardCard
          title="Interview"
          value={stats.interview}
          color="#8b5cf6"
        />

        <DashboardCard
          title="Rejected"
          value={stats.rejected}
          color="#ef4444"
        />

        <DashboardCard
          title="Selected"
          value={stats.selected}
          color="#14b8a6"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <DashboardCharts stats={stats} />
      </div>
    </section>
  );
}

export default Dashboard;