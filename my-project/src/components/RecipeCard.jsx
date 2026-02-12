import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function RecipeCard({ recipe }) {
  const cardRef = useRef(null);

  // GSAP entrance animation
  useEffect(() => {
    gsap.from(cardRef.current, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  return (
    <div
      ref={cardRef}
      className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition-transform"
    >
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-white font-semibold text-lg">{recipe.title}</h3>
        {recipe.nutrition?.nutrients && (
          <p className="text-gray-300 text-sm">
            Calories: {Math.round(recipe.nutrition.nutrients[0]?.amount || 0)}
          </p>
        )}
        <a
          href={recipe.sourceUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 px-4 py-2 bg-gradient-to-r from-orange-400 to-red-500 rounded-xl text-white text-center font-medium shadow hover:scale-105 transition"
        >
          View Recipe
        </a>
      </div>
    </div>
  );
}
