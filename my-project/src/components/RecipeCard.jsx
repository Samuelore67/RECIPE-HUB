export default function RecipeCard({ recipe }) {
  return (
    <div className="bg-[#0b1220]  border-[#1f2a44] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition transform">
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-full h-48 object-cover rounded-t-2xl"
      />
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-white font-bold text-lg">{recipe.strMeal}</h3>
        <p className="text-gray-300 text-sm">
          {recipe.strInstructions?.slice(0, 80)}...
        </p>
        <a
          href={recipe.strSource || recipe.strYoutube || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-xl text-white text-center font-semibold shadow transition"
        >
          View Recipe
        </a>
      </div>
    </div>
  );
}