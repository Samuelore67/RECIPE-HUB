import { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import RecipeGrid from "../components/RecipeGrid";
import gsap from "gsap";

export default function Dashboard() {
  const [query, setQuery] = useState("pizza");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch recipes (example: from API or mock)
  useEffect(() => {
    if (!query) return;
    setLoading(true);

    // Mock fetching function
    const fetchRecipes = async () => {
      try {
        // Example: replace with real API
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
        );
        const data = await response.json();
        setRecipes(data.meals || []);
      } catch (err) {
        console.error(err);
        setRecipes([]);
      } finally {
        setLoading(false);
      }
    };

    // Add a small animation delay
    const timer = setTimeout(() => fetchRecipes(), 300);
    return () => clearTimeout(timer);
  }, [query]);

  // Animate recipe grid on load
  useEffect(() => {
    gsap.from(".recipe-card", {
      opacity: 0,
      y: 30,
      stagger: 0.15,
      duration: 0.8,
      ease: "power3.out",
    });
  }, [recipes]);

  return (
    <DashboardLayout>
      {/* Search */}
      <div className="mb-6 flex justify-center">
        <input
          type="text"
          placeholder="Search any recipe..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-lg px-4 py-3 rounded-xl bg-black/30 border border-white/10 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
        />
      </div>

      {/* Loading State */}
      {loading && (
        <p className="text-center text-gray-300 mt-10">Loading recipes...</p>
      )}

      {/* Empty State */}
      {!loading && recipes.length === 0 && (
        <p className="text-center text-gray-300 mt-10">
          No recipes found for "{query}"
        </p>
      )}

      {/* Recipe Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {!loading &&
          recipes.map((recipe) => (
            <div
              key={recipe.idMeal}
              className="recipe-card relative bg-black/50 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-[0_25px_50px_rgba(255,140,0,0.4)] transition-transform duration-300 cursor-pointer"
            >
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-48 object-cover rounded-t-2xl"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white mb-1">
                  {recipe.strMeal}
                </h3>
                <p className="text-gray-300 text-sm">
                  {recipe.strArea} - {recipe.strCategory}
                </p>
              </div>
            </div>
          ))}
      </div>
    </DashboardLayout>
  );
}
