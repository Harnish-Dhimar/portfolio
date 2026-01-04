export default function Projects() {
  const projects = [
    {
      title: "Node.js Inventory Management System",
      link: "https://github.com/Harnish-Dhimar/nodejs-inventiry_management",
      tech: "Node.js, Express.js, MongoDB, JWT, Nodemailer",
      description: [
        "Backend system for shopkeepers to manage inventory efficiently.",
        "JWT & bcrypt based authentication for secure login.",
        "OTP-based password reset using Nodemailer.",
        "RESTful APIs for CRUD operations on products & transactions.",
        "Real-time inventory quantity updates based on transactions."
      ]
    },
    {
      title: "CareerLink – Job Recruitment Web Portal",
      link: "",
      tech: ".NET Core 8, MVC, Web API, PostgreSQL",
      description: [
        "Multi-role job portal for Admins, Recruiters, and Candidates.",
        "Admin panel for user, recruiter, and company verification.",
        "Recruiter tools for job posting, applications & hiring.",
        "Candidate features for job applications & status tracking.",
        "Automated email notifications for shortlisted candidates."
      ]
    },
    {
      title: "Team Management System (MERN Stack)",
      link: "",
      tech: "MongoDB, Express.js, React, Node.js",
      description: [
        "Learning and gaining hands-on experience with MERN stack.",
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-black">
      <div className="max-w-6xl mx-auto px-4 animate-fadeUp">

        {/* Heading */}
        <h2 className="text-3xl font-bold mb-4 hover:text-orange-500 cursor-pointer">Projects</h2>
        <div className="w-20 h-1 bg-primary mb-12"></div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border border-gray-800 rounded-xl p-6
                         hover:border-primary hover:-translate-y-2
                         transition-all duration-300 bg-gray-900/40"
            >
              {/* Title */}
              <h3 className="text-xl font-semibold mb-2 text-white">
                {project.title}
              </h3>

              {/* Tech Stack */}
              <p className="text-sm text-primary mb-4">
                {project.tech}
              </p>

              {/* Description */}
              <ul className="text-gray-400 space-y-2 mb-6 list-disc list-inside">
                {project.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              {/* Link */}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-primary border border-primary px-4 py-2 rounded
                             hover:bg-primary hover:text-black transition"
                >
                  View on GitHub →
                </a>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
