import { NavLink } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Chef", path: "/chef" },
  { name: "Menu", path: "/menu" },
  { name: "Recipes", path: "/recipes" },
  { name: "Contact", path: "/contact" },
];

function Footer() {
  const footerRef = useRef(null);
  const columnsRef = useRef([]);
  const iconsRef = useRef([]);

  /* ================================
     GSAP ANIMATIONS
  ================================== */
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer entrance
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 80%",
          },
        }
      );

      // Columns stagger
      gsap.from(columnsRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        },
      });

      // Social icons pop
      gsap.from(iconsRef.current, {
        scale: 0.5,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  /* ================================
     COMPONENT
  ================================== */
  return (
    <footer ref={footerRef} className="relative mt-20 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute top-20 -right-32 w-96 h-96 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl" />
      </div>

      {/* Glass Container */}
      <div className="backdrop-blur-2xl bg-black/50 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] rounded-2xl mx-1.5 md:mx-auto max-w-7xl py-14 px-6">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Column 1 */}
          <div ref={(el) => (columnsRef.current[0] = el)}>
            <h1 className="text-2xl font-bold text-white mb-3">
              Recipe
              <span className="text-orange-400 drop-shadow-[0_0_12px_rgba(255,140,0,0.7)]">
                Hub
              </span>
            </h1>
            <p className="text-gray-300 leading-relaxed">
              Discover delicious recipes and cooking tips from world-class chefs.
              Save your favorites and enjoy a smooth, modern cooking experience.
            </p>
          </div>

          {/* Column 2 */}
          <div ref={(el) => (columnsRef.current[1] = el)}>
            <h2 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-300"
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div ref={(el) => (columnsRef.current[2] = el)}>
            <h2 className="text-lg font-semibold text-white mb-4">
              Contact
            </h2>
            <p className="text-gray-300">hello@recipehub.com</p>
            <p className="text-gray-300 mb-4">+234 800 123 4567</p>

            <div className="flex gap-4">
              {[FaFacebook, FaInstagram, FaTwitter].map((Icon, index) => (
                <a
                  key={index}
                  ref={(el) => (iconsRef.current[index] = el)}
                  href="#"
                  className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-md
                             hover:scale-110 hover:bg-white/20 transition-all duration-300"
                >
                  <Icon className="text-white" size={20} />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 mt-10 pt-4 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} RecipeHub. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
