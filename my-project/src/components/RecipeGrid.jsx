import { useState, useEffect } from "react";
import RecipeCard from "./RecipeCard";
import RecipeModal from "./RecipeModal";
import mealsData from "../data/meals.json"; // fallback data

export default function RecipeGrid({ query }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // Fetch recipes
  useEffect(() => {
    if (!query) return;

    const fetchMeals = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
        );
        const data = await response.json();
        setRecipes(data.meals || mealsData.meals);
      } catch (e) {
        console.error(e);
        setRecipes(mealsData.meals);
      }
      setLoading(false);
    };

    fetchMeals();
  }, [query]);

  if (loading)
    return <p className="text-white text-center mt-10">Searching recipes...</p>;

  if (recipes.length === 0)
    return (
      <p className="text-white text-center mt-10">
        No recipes found for "{query}"
      </p>
    );

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 lg:pl-18">
        {recipes.map((recipe) => (
          <div key={recipe.idMeal} onClick={() => setSelectedRecipe(recipe)}>
            <RecipeCard recipe={recipe} />
          </div>
        ))}
      </div>

      {/* Modal Preview */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </>
  );
}