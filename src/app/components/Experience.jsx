export default function Experience() {
  // Add your experiences here
  const experiences = [
    {
      role: "Trainee Software Developer",
      location: "Surat, Gujarat",
      company: "Flyfot Finesse",
      duration: "September 2025 - Present",
      description:
        "Building responsive user interfaces using React.js, Next.js, and Tailwind CSS. Working on frontend projects to enhance user experience and performance.",
    },
    {
      role: "Software developer Intern",
      company: "Casepoint Pvt. Ltd.",
      duration: "Jan 2025 - June 2025",
      description:
        "Acquired practical knowledge in .NET Core, .NET 8, and PostgreSQL by developing a fullstack project (CareerLink – Job Recruitment Portal). ",
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-800 animate-fadeUp">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold mb-4 hover:text-orange-500 cursor-pointer">Experience</h2>
        <div className="w-20 h-1 bg-primary mb-12"></div>

        {/* Experience Cards */}
        <div className="relative border-l border-gray-700 pl-6 space-y-10">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative bg-gray-900 p-6 rounded-xl border border-gray-800
                 hover:border-primary hover:-translate-y-1
                 hover:shadow-[0_0_25px_rgba(247,144,0,0.25)]
                 transition-all duration-300"
            >
              {/* Timeline Dot */}
              <span className="absolute -left-[34px] top-6 w-4 h-4 bg-primary rounded-full"></span>

              {/* Role */}
              <h3 className="text-xl font-semibold text-primary">{exp.role}</h3>

              {/* Company + Duration */}
              <p className="text-gray-300 font-medium">{exp.company}</p>
              <p className="text-sm text-gray-400 italic mb-3">
                {exp.location} • {exp.duration}
              </p>

              {/* Description */}
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                {Array.isArray(exp.description) ? (
                  exp.description.map((point, i) => <li key={i}>{point}</li>)
                ) : (
                  <li>{exp.description}</li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
