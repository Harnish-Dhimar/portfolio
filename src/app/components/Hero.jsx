export default function Hero() {
  const techs = ["JS", "TS", "React", "Next", "Node", "Mongo", "Postgres"];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">

      {/* Orbit Wrapper */}
      <div className="relative w-[600px] h-[600px] flex items-center justify-center">

        {/* OUTER ORBIT */}
        <div className="absolute w-full h-full rounded-full border border-gray-800 orbit">
          {techs.map((tech, index) => {
            const angle = (360 / techs.length) * index;
            return (
              <div
                key={tech}
                className="absolute top-1/2 left-1/2"
                style={{
                  transform: `rotate(${angle}deg) translate(300px) rotate(-${angle}deg)`
                }}
              >
                <span className="px-3 py-1 text-sm bg-gray-900 border border-gray-700 rounded-full text-primary">
                  {tech}
                </span>
              </div>
            );
          })}
        </div>

        {/* INNER ORBIT */}
        <div className="absolute w-[420px] h-[420px] rounded-full border border-gray-800 orbit-reverse"></div>

        {/* HERO CONTENT (SAFE ZONE) */}
        <div className="relative z-10 text-center px-6 max-w-xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight hover:text-orange-500 cursor-pointer transition">
            Hi, I&apos;m <span className="text-primary">Harnish Dhimar</span>
          </h1>

          <p className="mt-4 text-gray-400 text-lg">
            Full Stack Developer | React | Next.js | Node.js | Express | MongoDB | PostgreSQL
          </p>

          <a
            href="#projects"
            className="inline-block mt-8 px-6 py-3 border border-primary text-primary
                       hover:bg-primary hover:text-orange-500 transition rounded"
          >
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
}
