import Image from "next/image";

export default function Navbar() {
  const links = ["about", "skills", "experience", "projects", "contact"];

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex justify-between items-center">

        {/* Logo */}
        <h1 className="font-bold text-xl text-primary cursor-pointer">
          <Image src="/HD.png" height={60} width={60}  alt="HD" className="h-8 w-8 inline-block mr-2" />
        </h1>

        {/* Desktop Links */}
        <div className="space-x-6 hidden md:flex">
          {links.map(link => (
            <a
              key={link}
              href={`#${link}`}
              className="relative group text-gray-300 hover:text-primary transition hover:text-orange-500 cursor-pointer"
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
              <span
                className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary
                           group-hover:w-full transition-all duration-300"
              />
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
