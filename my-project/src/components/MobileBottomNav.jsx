import { FiHome, FiHeart, FiSearch, FiUser, FiShoppingCart } from "react-icons/fi";
import { useState } from "react";

export default function MobileBottomNav({ onChangeTab }) {
  const [active, setActive] = useState("home");

  const notifications = { favorites: 3, cart: 5 };

  const navItems = [
    { key: "home", label: "Home", icon: FiHome, color: "orange-500" },
    { key: "favorites", label: "Favorites", icon: FiHeart, color: "red-500", badge: notifications.favorites },
    { key: "search", label: "Search", icon: FiSearch, color: "green-500" },
    { key: "cart", label: "Cart", icon: FiShoppingCart, color: "blue-500", badge: notifications.cart },
    { key: "profile", label: "Profile", icon: FiUser, color: "purple-500" },
  ];

  const handleClick = (key) => {
    setActive(key);
    if (onChangeTab) onChangeTab(key);
  };

  return (
    <>
      {/* Desktop Sidebar - Fixed */}
      <aside className="hidden lg:flex flex-col w-28 fixed left-0 top-12 bottom-0 bg-white dark:bg-[#0a1224] border-r border-gray-200 dark:border-[#1c2740] py-1 items-center gap-8 z-50">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = active === item.key;

          return (
            <button
              key={item.key}
              onClick={() => handleClick(item.key)}
              className="flex flex-col items-center relative p-2 pt-5 rounded-lg hover:bg-gray-100 dark:hover:bg-[#1c2740] transition-colors w-full justify-center"
            >
              {/* Icon */}
              <Icon className={`text-3xl ${isActive ? (item.key === "home" ? "text-orange-500" : `text-${item.color}`) : "text-gray-500"}`} />

              {/* Label */}
              {item.key === "home" && isActive ? (
                <span className="text-sm mt-1 bg-gradient-to-r from-orange-400 to-orange-500 text-transparent bg-clip-text">
                  {item.label}
                </span>
              ) : (
                <span className={`text-sm mt-1 ${isActive ? `text-${item.color}` : "text-gray-400"}`}>
                  {item.label}
                </span>
              )}

              {/* Badge */}
              {item.badge > 0 && (
                <span className="absolute top-1 right-4 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center text-white text-[0.6rem] font-bold animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </aside>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-4 left-4 right-4 bg-white dark:bg-[#0a1224] rounded-3xl shadow-2xl flex justify-between py-3 px-5 items-center z-50 border border-gray-200 dark:border-[#1c2740] backdrop-blur-lg">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = active === item.key;

          return (
            <button key={item.key} onClick={() => handleClick(item.key)} className="flex flex-col items-center relative">
              {/* Icon */}
              <Icon className={`text-2xl ${isActive ? (item.key === "home" ? "text-orange-500" : `text-${item.color}`) : "text-gray-500"}`} />

              {/* Label */}
              {item.key === "home" && isActive ? (
                <span className="text-xs mt-1 bg-gradient-to-r from-orange-400 to-orange-500 text-transparent bg-clip-text">
                  {item.label}
                </span>
              ) : (
                <span className={`text-xs mt-1 ${isActive ? `text-${item.color}` : "text-gray-500"}`}>
                  {item.label}
                </span>
              )}

              {/* Badge */}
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