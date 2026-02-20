import { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import RecipeGrid from "../components/RecipeGrid";

export default function Dashboard() {
  const [query, setQuery] = useState("chicken");
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  // Debounce effect for search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);
    return () => clearTimeout(handler);
  }, [query]);

  return (
    <DashboardLayout>
      {/* Floating Sticky Search Bar */}
      <div className="sticky top-19 z-50 flex justify-center px-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any recipe..."
          className="
            w-full max-w-2xl
            px-6 py-4
            rounded-3xl
            bg-[#0b1220]/70
            border border-[#1f2a44]
            text-white text-lg
            shadow-xl
            focus:border-cyan-400
            focus:ring-2 focus:ring-cyan-400/40
            outline-none
            backdrop-blur-md
            transition
            duration-300
            hover:scale-[1.01]
          "
        />
      </div>

      {/* Scrollable Recipe Section */}
      <div className="mt-6 p-4 overflow-y-auto">
        {/* RecipeGrid handles responsive right-alignment */}
        <RecipeGrid query={debouncedQuery} />
      </div>
    </DashboardLayout>
  );
}