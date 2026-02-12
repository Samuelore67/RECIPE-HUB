// Card.js
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Card({ title, desc, icon: Icon, index }) {
  const cardRef = useRef(null);
  const iconRef = useRef(null);

  /* ================================
     GSAP ANIMATIONS
  ================================== */
  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // Scroll-triggered entrance animation
      gsap.from(cardRef.current, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
        delay: index * 0.15,
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
        },
      });

      // Floating icon animation
      if (iconRef.current) {
        gsap.to(iconRef.current, {
          y: -10,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

    }, cardRef);

    return () => ctx.revert();
  }, [index]);

  /* ================================
     COMPONENT
  ================================== */
  return (
    <div
      ref={cardRef}
      className="bg-black/50 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 
                 flex flex-col items-center text-center
                 shadow-[0_20px_40px_rgba(0,0,0,0.5)]
                 hover:scale-105
                 hover:shadow-[0_30px_60px_rgba(255,140,0,0.5)]
                 transition-transform duration-300 cursor-pointer"
    >
      {Icon && (
        <Icon
          ref={iconRef}
          className="text-orange-400 mb-4 text-5xl 
                     drop-shadow-[0_0_12px_rgba(255,140,0,0.7)]"
        />
      )}

      <h3 className="text-white text-xl font-semibold mb-2">
        {title}
      </h3>

      <p className="text-gray-300 text-sm">
        {desc}
      </p>
    </div>
  );
}

export default Card;
