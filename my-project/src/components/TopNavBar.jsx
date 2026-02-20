import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

export default function TopNavBar() {
  const [visible, setVisible] = useState(true);
  const barRef = useRef(null);

  // Slide + scale animation on mount
  useEffect(() => {
    if (!barRef.current) return;

    gsap.fromTo(
      barRef.current,
      { y: -150, scale: 0.95, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  // Close animation
  const closeBar = () => {
    if (!barRef.current) return;
    gsap.to(barRef.current, {
      y: -150,
      scale: 0.95,
      opacity: 0,
      duration: 0.6,
      ease: "power3.in",
      onComplete: () => setVisible(false),
    });
  };

  if (!visible) return null;

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 w-full h-64 sm:h-72 lg:h-80 z-[999] overflow-hidden rounded-b-3xl shadow-2xl"
    >
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src="/videos/cooking.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

      {/* Text & CTA */}
      <div className="absolute left-6 bottom-6 text-white max-w-md">
        <h2 className="text-xl sm:text-3xl font-bold mb-2 animate-slideIn">
          🍴 Discover Delicious Recipes!
        </h2>
        <p className="text-sm sm:text-base opacity-90 mb-2 animate-slideIn delay-200">
          Explore thousands of meals instantly and cook like a pro.
        </p>
        <button
          onClick={() => alert("Start browsing recipes!")}
          className="mt-3 bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-xl font-semibold shadow-lg transition transform hover:scale-105 animate-slideIn delay-400"
        >
          Browse Recipes
        </button>
      </div>

      {/* Close Button */}
      <button
        onClick={closeBar}
        className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 text-white rounded-full w-9 h-9 flex items-center justify-center text-lg transition"
      >
        ✕
      </button>
    </div>
  );
}