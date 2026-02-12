import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

/* ================================
   RECIPES DATA
=================================== */
const recipesData = [
  {
    name: "Spaghetti Carbonara",
    category: "Italian",
    img: "https://img.freepik.com/premium-photo/spaghetti-carbonara_1232-12345.jpg?w=740",
    desc: "Classic Italian pasta with creamy sauce, pancetta, and Parmesan cheese.",
  },
  {
    name: "Jollof Rice",
    category: "African",
    img: "https://img.freepik.com/free-photo/plate-nigerian-jollof-rice-with-chicken-vegetables_2829-19582.jpg?w=740&t=st=1676124132~exp=1676124732~hmac=8cbdd94e3e6b982e6d53a5d5d9b5ab2f622e2b8d1f6e02b7b02b1e6574e90a1e",
    desc: "West African favorite: spicy tomato rice with vegetables and protein.",
  },
  {
    name: "Sushi Platter",
    category: "Japanese",
    img: "https://img.freepik.com/premium-photo/sushi-set-with-soy-sauce_107420-27949.jpg?w=740",
    desc: "Assorted sushi rolls and nigiri, fresh from the chef's preparation.",
  },
  {
    name: "Chocolate Lava Cake",
    category: "Dessert",
    img: "https://img.freepik.com/premium-photo/chocolate-lava-cake-with-berries_53876-121789.jpg?w=740",
    desc: "Molten chocolate cake served warm, a perfect dessert indulgence.",
  },
  {
    name: "Lasagna",
    category: "Italian",
    img: "https://img.freepik.com/free-photo/close-up-baked-lasagna-tray_181624-35211.jpg?w=740&t=st=1676124215~exp=1676124815~hmac=6bb7b0f85b76e4f73e32661f7b20c914b80b57ec8b4d0a7ee88a9df61d307e3f",
    desc: "Layered pasta with meat, cheese, and rich tomato sauce.",
  },
];

/* ================================
   RECIPES COMPONENT
=================================== */
function Recipes() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Italian", "African", "Japanese", "Dessert"];

  /* ================================
     GSAP ANIMATION
  =================================== */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  const filteredRecipes =
    filter === "All"
      ? recipesData
      : recipesData.filter((r) => r.category === filter);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen px-6 py-28 bg-black/20 backdrop-blur-sm overflow-hidden"
    >
      {/* Soft Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute top-20 -right-32 w-96 h-96 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl" />
      </div>

      {/* Section Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg">
          Our <span className="text-orange-400">Recipes</span>
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
          Discover our curated recipes and get inspired to cook delicious meals.
        </p>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full font-medium text-sm transition
                ${
                  filter === cat
                    ? "bg-orange-400 text-white"
                    : "bg-white/10 text-gray-300 hover:bg-orange-400/40"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Recipe Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRecipes.map((recipe, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="relative bg-black/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.5)]
                       hover:scale-105 hover:shadow-[0_25px_50px_rgba(255,140,0,0.4)] transition-transform duration-300 group cursor-pointer"
          >
            <img
              src={recipe.img}
              alt={recipe.name}
              className="w-full h-48 object-cover rounded-2xl mb-4 group-hover:scale-105 transition-transform duration-500"
            />
            <h3 className="text-xl font-semibold text-white mb-1">{recipe.name}</h3>
            <p className="text-gray-300 text-sm mb-2">{recipe.category}</p>
            <p className="text-gray-400 text-sm">{recipe.desc}</p>

            {/* Accent Bar */}
            <div className="absolute bottom-0 left-0 h-1 w-1/4 bg-orange-400 rounded-full group-hover:w-full transition-all duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Recipes;
