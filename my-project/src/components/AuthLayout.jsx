import { useEffect, useRef } from "react";
import gsap from "gsap";

function AuthLayout({ children, title, subtitle }) {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { y: 50, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "power4.out",
      }
    );
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative">
      <div
        ref={cardRef}
        className="w-full max-w-md rounded-3xl bg-black/60 backdrop-blur-2xl border border-white/10 shadow-[0_40px_80px_rgba(0,0,0,0.7)] p-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
        <p className="text-gray-400 mb-8">{subtitle}</p>

        {children}
      </div>
    </div>
  );
}

export default AuthLayout;
