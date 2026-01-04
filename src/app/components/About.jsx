export default function About() {
  return (
    <section id="about" className="py-20 max-w-6xl mx-auto px-4 animate-fadeUp">
      {/* Section Heading */}
      <h2 className="text-3xl font-bold mb-4 hover:text-orange-500 cursor-pointer">About Me</h2>
      <div className="w-20 h-1 bg-primary mb-8"></div>

      {/* About Content */}
      <p className="text-gray-400 leading-relaxed mb-4">
        I’m a dedicated and curious software developer focused on building modern, 
        scalable web applications 💻✨. I have a passion for writing clean, efficient 
        code and solving real-world problems 🚀💡.
      </p>

      <p className="text-gray-400 leading-relaxed mb-4">
        <span className="font-semibold text-primary">Frontend:</span> HTML, CSS, JavaScript, 
        React.js, Next.js 🎨🧩<br/>
        <span className="font-semibold text-primary">Backend:</span> Node.js, Express.js, Laravel ⚙️<br/>
        <span className="font-semibold text-primary">Databases:</span> PostgreSQL, MongoDB 🗄️
      </p>

      <p className="text-gray-400 leading-relaxed mb-4">
        I enjoy working across the full stack — designing RESTful APIs 🔗, managing databases 📊, 
        and creating interactive, responsive user interfaces 📱.
      </p>

      <p className="text-gray-400 leading-relaxed mb-8">
        I’m a developer with a strong learning mindset 📚, continuously improving my skills, 
        exploring new technologies 🔍, and refining best practices ✅. I adapt quickly, enjoy 
        collaboration 🤝, and love taking on new challenges 💡🔥. Currently, I’m focused on 
        backend development with Node.js, building scalable, high-performance server-side 
        applications.
      </p>

      {/* Education Section */}
      <h3 className="text-2xl font-bold text-primary mb-4">Education</h3>
      <div className="space-y-4">
        <div>
          <p className="text-gray-400 font-semibold">BCA (2020 - 2023)</p>
          <p className="text-gray-500">SDJ International College</p>
        </div>
        <div>
          <p className="text-gray-400 font-semibold">MCA (2023 - 2025)</p>
          <p className="text-gray-500">Department of Computer Science, VNSGU</p>
        </div>
      </div>
    </section>
  );
}
