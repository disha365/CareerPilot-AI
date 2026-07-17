function DashboardCard({ title, value, color }) {
  return (
    <div
      className="bg-white rounded-2xl shadow-lg p-6 border-l-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      style={{ borderColor: color }}
    >
      <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">
        {title}
      </p>

      <h2
        className="text-4xl font-bold mt-3"
        style={{ color }}
      >
        {value}
      </h2>
    </div>
  );
}

export default DashboardCard;