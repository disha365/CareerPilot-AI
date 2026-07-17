import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

import { Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function DashboardCharts({ stats }) {
  const doughnutData = {
    labels: ["Applied", "Interview", "Rejected", "Selected"],
    datasets: [
      {
        data: [
          stats.applied,
          stats.interview,
          stats.rejected,
          stats.selected,
        ],
        backgroundColor: [
          "#f59e0b",
          "#8b5cf6",
          "#ef4444",
          "#14b8a6",
        ],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: ["Resumes", "Applications"],
    datasets: [
      {
        label: "Count",
        data: [
          stats.total_resumes,
          stats.total_applications,
        ],
        backgroundColor: [
          "#2563eb",
          "#10b981",
        ],
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-6 text-center">
          Application Status
        </h3>

        <div className="max-w-sm mx-auto">
          <Doughnut data={doughnutData} />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-semibold mb-6 text-center">
          Resume vs Applications
        </h3>

        <Bar
          data={barData}
          options={barOptions}
        />
      </div>
    </div>
  );
}

export default DashboardCharts;