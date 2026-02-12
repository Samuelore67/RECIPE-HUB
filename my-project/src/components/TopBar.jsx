import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function TopBar() {
  const barRef = useRef(null);

  useEffect(() => {
    gsap.from(barRef.current, {
      y: -30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  return (
    <div
      ref={barRef}
      className="flex items-center justify-between p-4 lg:p-6 bg-black/20 backdrop-blur-xl border-b border-white/10 shadow-md rounded-b-2xl mb-6"
    >
      <input
        type="text"
        placeholder="Search for recipes..."
        className="w-full max-w-lg px-4 py-2 rounded-xl bg-black/30 border border-white/10 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 text-white"
      />
      <div className="ml-4">
        <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center text-black font-bold">
          A
        </div>
      </div>
    </div>
  );
}
