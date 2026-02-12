import { useRef, useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import gsap from "gsap";

export default function DashboardLayout({ children }) {
  const contentRef = useRef(null);

  // Animate content on mount
  useEffect(() => {
    gsap.from(contentRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col lg:flex-row">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Top navbar */}
        <TopBar />

        {/* Content */}
        <main
          ref={contentRef}
          className="flex-1 p-6 lg:p-10 bg-black/20 backdrop-blur-xl"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
