export default function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <div className="bg-[#0b1220] border border-[#243055] rounded-3xl max-w-lg w-full p-6 relative shadow-2xl animate-fadeIn">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-xl hover:bg-[#1f2a44] rounded-full w-9 h-9 flex items-center justify-center transition"
        >
          ✕
        </button>

        {/* Recipe Image */}
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full rounded-2xl mb-4 shadow-lg"
        />

        {/* Recipe Info */}
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">{recipe.strMeal}</h2>
        <p className="text-gray-300 text-sm sm:text-base mb-2">
          Ready in {recipe.strReadyInMinutes || "N/A"} minutes
        </p>
        <p className="text-gray-400 text-sm sm:text-base max-h-40 overflow-y-auto">
          {recipe.strInstructions || "No instructions available."}
        </p>

        {/* External Link */}
        <a
          href={recipe.strSource || recipe.strYoutube || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block w-full text-center bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-xl font-semibold shadow transition"
        >
          Open Full Recipe
        </a>
      </div>
    </div>
  );
}