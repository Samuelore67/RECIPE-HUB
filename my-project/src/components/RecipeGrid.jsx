import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export default function RecipeGrid({ query }) {
  const [recipes, setRecipes] = useState([]);
  const gridRef = useRef(null);

  // Fetch recipes from Spoonacular
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await fetch(
          `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=12&addRecipeInformation=true&apiKey=${import.meta.env.VITE_SPOON_KEY}`
        );
        const data = await res.json();
        setRecipes(data.results || []);
      } catch (err) {
        console.error("Error fetching recipes:", err);
      }
    };
    fetchRecipes();
  }, [query]);

  // GSAP stagger animation
  useEffect(() => {
    if (recipes.length > 0) {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, [recipes]);

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      {recipes.map((recipe) => (
        <div
          key={recipe.id}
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
      ))}
    </div>
  );
}
