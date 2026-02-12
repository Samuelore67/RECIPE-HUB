import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const images = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  "https://images.unsplash.com/photo-1498579809087-ef1e558fd1da",
  "https://images.unsplash.com/photo-1525755662778-989d0524087e",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1",
];

function Hero() {
  const wheelRef = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const total = images.length;
    const tl = gsap.timeline({ repeat: -1, defaults: { ease: "power3.inOut" } });

    for (let i = 0; i < total; i++) {
      tl.to({}, {
        duration: 1.5,
        onStart: () => setIndex(i)
      });
    }
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center
      bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1950&q=80')]
      bg-cover bg-center">

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>

      <div className="relative z-10 max-w-7xl w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-300 mb-4 mt-8">
            Discover Delicious Recipes
          </h1>
          <p className="text-gray-200 text-base sm:text-lg md:text-xl mb-6">
            Explore, cook, and save your favorite recipes with RecipeHub.
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <Link className="px-6 py-3 bg-orange-600 text-white rounded-lg shadow-lg hover:bg-orange-700 transition">
              Browse Recipes
            </Link>
            <Link className="px-6 py-3 bg-white/30 backdrop-blur-md text-gray-200 rounded-lg shadow-lg hover:bg-white/50 transition">
              Learn More
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE — BIGGER CURVED FAN */}
        <div className="flex justify-center md:justify-end mt-8 md:mt-0 perspective-[1200px]">
          <div className="relative w-[80vw] max-w-[500px] aspect-square flex items-center justify-center">

            {images.map((src, i) => {
              const offset = i - index;
              const scale = offset === 0 ? 1 : 0.75; // front image bigger, back smaller
              const rotateY = offset * 30; // curved fan angle
              const zIndex = -Math.abs(offset) + images.length;

              return (
                <div
                  key={i}
                  className="absolute w-72 sm:w-80 md:w-96 h-72 sm:h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500"
                  style={{
                    transform: `translateX(${offset * 80}px) rotateY(${rotateY}deg) scale(${scale})`,
                    zIndex,
                  }}
                >
                  <img
                    src={`${src}?auto=format&fit=crop&w=800&q=80`}
                    alt=""
                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-orange-400/20 via-transparent to-red-400/20 pointer-events-none"></div>
                </div>
              );
            })}

            {/* Remove the orange ring glow */}
            {/* Soft shadow below */}
            <div className="absolute bottom-0 w-3/4 h-12 bg-gradient-to-t from-black/50 to-transparent rounded-full blur-xl pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
