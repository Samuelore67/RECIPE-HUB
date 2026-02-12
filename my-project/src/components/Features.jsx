// Features.js
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { FaUtensils, FaLeaf, FaFireAlt, FaStar } from "react-icons/fa";
import Card from "./Card";

/* ================================
   DATA
================================== */
const featuresData = [
  {
    title: "Delicious Recipes",
    desc: "Explore thousands of tasty recipes from world-class chefs.",
    icon: FaUtensils,
  },
  {
    title: "Healthy Choices",
    desc: "Discover dishes that are both healthy and delicious.",
    icon: FaLeaf,
  },
  {
    title: "Cooking Tips",
    desc: "Learn tips and tricks to make cooking effortless.",
    icon: FaFireAlt,
  },
  {
    title: "Top Rated",
    desc: "Find the highest-rated recipes loved by our users.",
    icon: FaStar,
  },
];

function Features() {
  const sectionRef = useRef(null);

  /* ================================
     GSAP ANIMATION
  ================================== */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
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
      className="relative min-h-screen px-6 py-24 flex flex-col items-center justify-center overflow-hidden bg-black/20 backdrop-blur-sm"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute top-20 -right-32 w-96 h-96 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl" />
      </div>

      {/* Section Title */}
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 drop-shadow-lg text-center">
        Our Features
      </h2>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl w-full">
        {featuresData.map((feature, index) => (
          <Card
            key={index}
            title={feature.title}
            desc={feature.desc}
            icon={feature.icon}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

export default Features;
