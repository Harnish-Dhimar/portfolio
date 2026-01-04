export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-900 animate-fadeUp">
      <div className="max-w-6xl mx-auto px-4 text-center">

        {/* Section Heading */}
        <h2 className="text-3xl font-bold mb-4 hover:text-orange-500 cursor-pointer">Contact</h2>
        <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>

        <p className="text-gray-400 mb-8">
          I’m open to work opportunities, collaborations, or just a friendly chat! 🤝
        </p>

        {/* Contact Cards */}
        <div className="flex flex-col md:flex-row justify-center gap-6">
          
          {/* Email Card */}
          <a
            href="mailto:harnish.dhimar11@gmail.com"
            className="flex items-center gap-4 bg-gray-800 hover:bg-gray-700 transition p-4 rounded shadow-md text-gray-300 hover:text-black group"
          >
            {/* Email Icon (SVG) */}
            <svg
              className="w-6 h-6 text-primary group-hover:text-black transition"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M2 4a2 2 0 012-2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4zm2 0v.01L12 13 20 4.01V4H4zm0 16h16V8l-8 7-8-7v12z" />
            </svg>
            <span className="font-medium">harnish.dhimar11@gmail.com</span>
          </a>

          {/* LinkedIn Card */}
          <a
            href="https://www.linkedin.com/in/harnish-dhimar" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-gray-800 hover:bg-gray-700 transition p-4 rounded shadow-md text-gray-300 hover:text-black group"
          >
            {/* LinkedIn Icon (SVG) */}
            <svg
              className="w-6 h-6 text-primary group-hover:text-black transition"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19 0h-14a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5v-14a5 5 0 00-5-5zm-11 19h-3v-10h3v10zm-1.5-11.3a1.7 1.7 0 110-3.4 1.7 1.7 0 010 3.4zm13.5 11.3h-3v-5.5c0-1.3-.5-2.2-1.7-2.2-1 0-1.5.7-1.7 1.4-.1.3-.1.8-.1 1.3v5h-3v-10h3v1.4c.4-.7 1.2-1.7 3-1.7 2.2 0 3.8 1.5 3.8 4.8v5.5z" />
            </svg>
            <span className="font-medium">LinkedIn Profile</span>
          </a>

        </div>
      </div>
    </section>
  );
}