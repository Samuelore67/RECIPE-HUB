import { useRef, useEffect } from "react";
import gsap from "gsap";
import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";

/* ================================
   CHEF DATA
=================================== */
const chefs = [
  {
    name: "Giovanni Rossi",
    specialty: "Italian Cuisine",
    img: "https://img.freepik.com/premium-photo/portrait-african-chef-smile-studio-hospitality-career-young-cook-small-business-entrepreneur-black-man-happy-arms-crossed-confidence-uniform-with-hat-by-white-background_590464-268341.jpg?ga=GA1.1.477894453.1755084110&semt=ais_hybrid&w=740&q=80",
    socials: { instagram: "#", twitter: "#", facebook: "#" },
  },
  {
    name: "Aisha Bello",
    specialty: "African Cuisine",
    img: "https://img.freepik.com/premium-photo/female-chef-with-tray-food-hand-isolated-white-space_70216-4293.jpg?ga=GA1.1.477894453.1755084110&semt=ais_hybrid&w=740&q=80",
    socials: { instagram: "#", twitter: "#", facebook: "#" },
  },
  {
    name: "Kenji Takahashi",
    specialty: "Japanese Cuisine",
    img: "https://img.freepik.com/premium-photo/happy-male-indian-chef-toque_380164-226422.jpg?ga=GA1.1.477894453.1755084110&semt=ais_hybrid&w=740&q=80",
    socials: { instagram: "#", twitter: "#", facebook: "#" },
  },
  {
    name: "Sophia Martinez",
    specialty: "Pastry & Desserts",
    img: "https://img.freepik.com/premium-photo/this-soup-is-perfect-confident-young-african-chef-white-uniform-holding-casserole-scoop_425904-20632.jpg?ga=GA1.1.477894453.1755084110&semt=ais_hybrid&w=740&q=80",
    socials: { instagram: "#", twitter: "#", facebook: "#" },
  },
];

function Chef() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const imagesRef = useRef([]);

  /* ================================
     GSAP ANIMATIONS
  =================================== */
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section fade-in
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });

      // Cards stagger animation
      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
      });

      // Floating chef images
      imagesRef.current.forEach((img) => {
        gsap.to(img, {
          y: -10,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
          Meet Our <span className="text-orange-400">Chefs</span>
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
          Our world-class chefs bring their expertise and passion to every recipe.
          Learn from the best and elevate your cooking skills.
        </p>
      </div>

      {/* Chef Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {chefs.map((chef, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            className="relative bg-black/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.5)] 
                       hover:scale-105 hover:shadow-[0_25px_50px_rgba(255,140,0,0.4)] transition-transform duration-300 group cursor-pointer"
          >
            {/* Floating Image */}
            <img
              ref={(el) => (imagesRef.current[index] = el)}
              src={chef.img}
              alt={chef.name}
              className="w-full h-48 object-cover rounded-2xl mb-4"
            />

            <h3 className="text-xl font-semibold text-white mb-1">{chef.name}</h3>
            <p className="text-gray-300 text-sm mb-3">{chef.specialty}</p>

            {/* Social Icons */}
            <div className="flex gap-3">
              <a href={chef.socials.instagram} className="text-white/80 hover:text-orange-400 transition-colors">
                <FaInstagram />
              </a>
              <a href={chef.socials.twitter} className="text-white/80 hover:text-orange-400 transition-colors">
                <FaTwitter />
              </a>
              <a href={chef.socials.facebook} className="text-white/80 hover:text-orange-400 transition-colors">
                <FaFacebook />
              </a>
            </div>

            {/* Accent Bar */}
            <div className="absolute bottom-0 left-0 h-1 w-1/4 bg-orange-400 rounded-full group-hover:w-full transition-all duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Chef;
