import { useRef, useEffect } from "react";
import gsap from "gsap";

/* ================================
   DATA
================================== */
const cardsData = [
  {
    title: "Explore Recipes",
    desc: "Find new and exciting dishes daily.",
  },
  {
    title: "Save Favorites",
    desc: "Keep your favorite recipes in one place.",
  },
  {
    title: "Step-by-Step Guides",
    desc: "Follow easy-to-understand cooking instructions.",
  },
  {
    title: "Expert Chefs",
    desc: "Learn from world-class culinary masters.",
  },
];

function About() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  /* ================================
     GSAP ANIMATIONS
  ================================== */
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section fade-in
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });

      // Cards stagger animation
      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ================================
     COMPONENT
  ================================== */
  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-black/20 backdrop-blur-sm overflow-hidden px-6 py-24"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute top-20 -right-32 w-96 h-96 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            About <span className="text-orange-400">RecipeHub</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            RecipeHub is your ultimate culinary companion. Explore thousands of
            recipes from world-class chefs, save your favorites, and enjoy a
            smooth, modern cooking experience.
          </p>
        </div>

        {/* Right Cards */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cardsData.map((card, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="bg-black/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 
                         shadow-[0_20px_40px_rgba(0,0,0,0.5)] 
                         hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-xl font-semibold text-white mb-2">
                {card.title}
              </h3>
              <p className="text-gray-300 text-sm">{card.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;
