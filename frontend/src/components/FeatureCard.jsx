function FeatureCard() {
  const features = [
    {
      title: "Resume Analysis",
      description:
        "Extract skills automatically from your resume using AI-powered parsing.",
      icon: "📄",
    },
    {
      title: "Job Matching",
      description:
        "Compare your resume against any job description and calculate an ATS match score.",
      icon: "🎯",
    },
    {
      title: "Application Tracker",
      description:
        "Track every application and monitor your interview progress in one place.",
      icon: "📊",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-gray-900">
          Everything You Need
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14 max-w-2xl mx-auto">
          CareerPilot AI combines resume analysis, ATS matching and application
          tracking into one modern dashboard.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 shadow-md p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-5xl mb-6">{feature.icon}</div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeatureCard;