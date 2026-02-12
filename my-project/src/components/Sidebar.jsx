import { useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import gsap from "gsap";
import { FiHome, FiSearch, FiStar, FiSettings } from "react-icons/fi";

const links = [
  { name: "Home", icon: <FiHome />, path: "/" },
  { name: "Search", icon: <FiSearch />, path: "/search" },
  { name: "Favorites", icon: <FiStar />, path: "/favorites" },
  { name: "Settings", icon: <FiSettings />, path: "/settings" },
];

export default function Sidebar() {
  const sidebarRef = useRef(null);

  useEffect(() => {
    gsap.from(sidebarRef.current, {
      x: -200,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  return (
    <aside
      ref={sidebarRef}
      className="fixed lg:relative top-0 left-0 h-screen w-64 lg:w-72 bg-black/30 backdrop-blur-xl border-r border-white/10 shadow-2xl flex flex-col p-6 z-50"
    >
      <h1 className="text-2xl font-bold mb-8">
        Recipe
        <span className="text-orange-400">Hub</span>
      </h1>

      <nav className="flex flex-col gap-5">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-xl transition-all ${
                isActive
                  ? "bg-gradient-to-r from-orange-400 to-red-500 text-white shadow-lg"
                  : "text-gray-300 hover:bg-white/10"
              }`
            }
          >
            <span className="text-xl">{link.icon}</span>
            <span className="font-medium">{link.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
