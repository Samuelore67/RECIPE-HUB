import { FiLogOut, FiMoon, FiSun } from "react-icons/fi";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function TopNav(){

  const [dark,setDark]=useState(true);

  const toggleTheme=()=>{
    document.documentElement.classList.toggle("dark");
    setDark(!dark);
  };

  const logout=()=>{
    alert("Logout clicked");
  };

  return(

    <div className="
      fixed top-0 left-0 right-0
      h-16
      bg-[#0b1220]/85
      backdrop-blur-xl
      border-b border-[#1f2a44]
      flex items-center justify-between
      px-6
      z-[998]
      shadow-lg
    ">

      {/* LOGO */}
      <h1 className="text-white font-bold text-lg">
        🍴 Recipe Dashboard
      </h1>

      {/* RIGHT BUTTONS */}
      <div className="flex items-center gap-3">

        {/* THEME TOGGLE */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-[#111a30] hover:bg-[#18233f] text-white transition"
        >
          {dark ? <FiSun/> : <FiMoon/>}
        </button>

        {/* LOGOUT */}
       <Link
  to="/"
  className="
    px-4 py-2
    rounded-xl
    bg-red-500 hover:bg-red-600
    text-white font-semibold
    transition
  "
>
  Logout
</Link>

      </div>

    </div>
  );
}