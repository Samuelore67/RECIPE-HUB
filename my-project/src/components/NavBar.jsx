import { NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";


function NavBar() {
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const videoRef = useRef(null);
  const blurRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Chef", path: "/chef" },
    { name: "Menu", path: "/menu" },
    { name: "Recipes", path: "/recipes" },
    { name: "Contact", path: "/contact" },
  ];

  /* =======================
     NAVBAR ENTRANCE
  ======================= */
  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
    );
  }, []);

  /* =======================
     MOBILE MENU SLIDE
  ======================= */
  useEffect(() => {
    gsap.to(menuRef.current, {
      x: menuOpen ? 0 : "-100%",
      duration: 0.45,
      ease: "power3.inOut",
    });
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  /* =======================
     LINK HOVER
  ======================= */
  const handleEnter = (e) =>
    gsap.to(e.target, { scale: 1.08, duration: 0.2, ease: "power2.out" });
  const handleLeave = (e) =>
    gsap.to(e.target, { scale: 1, duration: 0.2, ease: "power2.out" });

  const linkClass = ({ isActive }) =>
    `group relative font-medium tracking-wide transition-colors duration-300
     ${isActive ? "text-orange-400" : "text-gray-200 hover:text-orange-400"}`;

  /* =======================
     SCROLL BLUR
  ======================= */
  useEffect(() => {
    let lastScroll = window.scrollY;

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const scrollingUp = currentScroll < lastScroll;
      lastScroll = currentScroll;

      gsap.to(navRef.current, {
        backdropFilter: scrollingUp ? "blur(28px)" : "blur(16px)",
        backgroundColor: scrollingUp
          ? "rgba(0,0,0,0.75)"
          : "rgba(0,0,0,0.5)",
        boxShadow: scrollingUp
          ? "0 30px 60px rgba(0,0,0,0.7)"
          : "0 20px 40px rgba(0,0,0,0.4)",
        duration: 0.35,
        ease: "power2.out",
      });

      const blurAmount = Math.min(window.scrollY / 30, 8);
      if (blurRef.current)
        blurRef.current.style.backdropFilter = `blur(${blurAmount}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* VIDEO GLASS BACKGROUND */}
      <div className="fixed inset-0 -z-20 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-25 blur-2xl scale-110"
        >
          <source src="/glass-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/50 via-black/80 to-red-500/40" />
      </div>

      {/* UPPER BLUR */}
      <div
        ref={blurRef}
        className="fixed top-0 inset-x-0 h-20 z-40 pointer-events-none backdrop-blur-xl bg-black/20"
      />

      {/* NAVBAR */}
      <header
        ref={navRef}
        className="sticky top-5 z-50 mx-auto max-w-7xl rounded-2xl bg-black/50 border border-white/10 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.6)] transition-transform"
      >
        <div className="px-4 py-4 flex items-center justify-between">
          {/* LOGO */}
          <h1 className="text-2xl font-bold text-white">
            Recipe
            <span className="text-orange-400">Hub</span>
          </h1>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex gap-8">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={linkClass}
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-gradient-to-r from-orange-400 to-red-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </NavLink>
            ))}
          </nav>

          {/* AUTH SPACE (DESKTOP) */}
          <div className="hidden md:flex items-center gap-3">
            <NavLink
              to="/signin"
              className="px-4 py-2 rounded-full text-sm text-white border border-white/20 hover:bg-white/10 transition"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/signup"
              className="px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-orange-400 to-red-500 hover:scale-105 transition"
            >
              Sign Up
            </NavLink>
          </div>

          {/* HAMBURGER */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center"
          >
            <div className="flex flex-col gap-1.5">
              <span className={`h-0.5 w-5 bg-white ${menuOpen && "rotate-45 translate-y-2"}`} />
              <span className={`h-0.5 w-5 bg-white ${menuOpen && "opacity-0"}`} />
              <span className={`h-0.5 w-5 bg-white ${menuOpen && "-rotate-45 -translate-y-2"}`} />
            </div>
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <aside
        ref={menuRef}
        className="fixed top-0 left-0 h-full w-4/5 bg-black/70 backdrop-blur-2xl border-r border-white/10 transform -translate-x-full z-40 pt-28 px-6 flex flex-col gap-6 md:hidden"
      >
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === "/"}
            onClick={() => setMenuOpen(false)}
            className="text-xl text-white hover:text-orange-400"
          >
            {link.name}
          </NavLink>
        ))}

        {/* AUTH SPACE (MOBILE) */}
        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-4">
          <NavLink
            to="/signin"
            onClick={() => setMenuOpen(false)}
            className="w-full py-3 rounded-xl text-center text-white border border-white/20"
          >
            Sign In
          </NavLink>
          <NavLink
            to="/signup"
            onClick={() => setMenuOpen(false)}
            className="w-full py-3 rounded-xl text-center text-white font-semibold bg-gradient-to-r from-orange-400 to-red-500"
          >
            Sign Up
          </NavLink>
        </div>
      </aside>
    </>
  );
}

export default NavBar;
