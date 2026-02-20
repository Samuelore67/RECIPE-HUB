import { FiHome, FiHeart, FiSearch, FiUser, FiShoppingCart } from "react-icons/fi";
import { useState } from "react";

export default function ResponsiveNavigation() {
  const [active, setActive] = useState("home");
  const notifications = { favorites: 3, cart: 5 };

  // Navigation items
  const navItems = [
    { key: "home", label: "Home", icon: FiHome, color: "orange-500" },
    { key: "favorites", label: "Favorites", icon: FiHeart, color: "red-500", badge: notifications.favorites },
    { key: "search", label: "Search", icon: FiSearch, color: "green-500" },
    { key: "cart", label: "Cart", icon: FiShoppingCart, color: "blue-500", badge: notifications.cart },
    { key: "profile", label: "Profile", icon: FiUser, color: "purple-500" },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-col w-20 bg-white dark:bg-[#0a1224] border-r border-gray-200 dark:border-[#1c2740] py-6 items-center gap-6">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => setActive(item.key)}
              className="flex flex-col items-center relative group"
            >
              <Icon className={`text-2xl ${active===item.key ? `text-${item.color}` : "text-gray-500"}`} />
              <span className={`text-xs mt-1 ${active===item.key ? `text-${item.color}` : "text-gray-500"} opacity-0 group-hover:opacity-100 transition-opacity`}>
                {item.label}
              </span>
              {item.badge > 0 && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              )}
            </button>
          );
        })}
      </div>

      {/* Mobile Bottom Bar */}
      <div className="lg:hidden fixed bottom-4 left-4 right-4 bg-white dark:bg-[#0a1224] rounded-3xl shadow-2xl flex justify-between py-3 px-5 items-center z-50 border border-gray-200 dark:border-[#1c2740] backdrop-blur-lg">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <button key={item.key} onClick={() => setActive(item.key)} className="flex flex-col items-center relative">
              <Icon className={`text-2xl ${active===item.key ? `text-${item.color}` : "text-gray-500"}`} />
              <span className={`text-xs mt-1 ${active===item.key ? `text-${item.color}` : "text-gray-500"}`}>
                {item.label}
              </span>
              {item.badge > 0 && (
                <span className="absolute top-0 right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center text-white text-[0.6rem] font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}