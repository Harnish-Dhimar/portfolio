export default function Skills() {
  // Skills with icons (SVGs)
  const skills = {
     "Programming Languages": [
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "C#", icon: "csharp" }
    ],
    "Frontend": [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "next" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Zustand", icon: "zustand" },
      { name: "React Hook Form", icon: "hookform" }
    ],
    "Backend": [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
      { name: "Laravel", icon: "laravel" }
    ],
    "ORM": [
      { name: "Eloquent", icon: "eloquent" },
      { name: "Prisma", icon: "prisma" }
    ],
    "ODM": [
      { name: "Mongoose", icon: "mongoose" }
    ],
    "Database": [
      { name: "MongoDB", icon: "mongodb" },
      { name: "PostgreSQL", icon: "postgres" }
    ],
   
  };

  // SVG icons for skills
  const Icons = {
    javascript: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2 2h20v20H2z" />
      </svg>
    ),
    typescript: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2 2h20v20H2z" />
      </svg>
    ),
    csharp: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 4h16v16H4z" />
      </svg>
    ),
    react: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 256 256">
        <circle cx="128" cy="128" r="20" />
        <g stroke="currentColor" strokeWidth="12" fill="none">
          <ellipse rx="80" ry="24" cx="128" cy="128" transform="rotate(0 128 128)" />
          <ellipse rx="80" ry="24" cx="128" cy="128" transform="rotate(60 128 128)" />
          <ellipse rx="80" ry="24" cx="128" cy="128" transform="rotate(120 128 128)" />
        </g>
      </svg>
    ),
    next: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L3 20h18L12 2z" />
      </svg>
    ),
    tailwind: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c-3.3 0-5.3-2.2-5.3-2.2s1.9-.2 3.3-1c2.1-1.3 3.3-3 3.3-3s-2.5-.2-4.3.8C6 7.6 4 9.4 4 9.4S5.9 9 8.3 10.3c2.1 1.1 3.3 3 3.3 3s-2.4.2-4.3-1C4 11.1 2 9.4 2 9.4s3.2 2 6 2.6c3.2.7 5.3-1.4 5.3-1.4s-1.5.8-3.3.8z" />
      </svg>
    ),
    zustand: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
    hookform: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <rect x="4" y="4" width="16" height="16" rx="2" />
      </svg>
    ),
    node: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l10 6v8l-10 6-10-6V8z" />
      </svg>
    ),
    express: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
    laravel: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12,2 22,8 22,16 12,22 2,16 2,8" />
      </svg>
    ),
    eloquent: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l10 10-10 10-10-10z" />
      </svg>
    ),
    prisma: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12,2 22,12 12,22 2,12" />
      </svg>
    ),
    mongoose: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
    mongodb: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l4 10-4 10-4-10z" />
      </svg>
    ),
    postgres: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <ellipse cx="12" cy="12" rx="10" ry="6" />
      </svg>
    ),
    
  };

  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 animate-fadeUp">

        <h2 className="text-3xl font-bold mb-6">Skills</h2>
        <div className="w-20 h-1 bg-primary mb-12"></div>

        <div className="grid gap-12 md:grid-cols-2">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-xl font-semibold text-primary mb-4">{category}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-4">
                {items.map(skill => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 border border-gray-700 p-4 text-gray-300 rounded
                               hover:border-primary hover:scale-105 transition-all duration-300"
                  >
                    {/* Icon */}
                    {Icons[skill.icon]}
                    {/* Skill Name */}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
