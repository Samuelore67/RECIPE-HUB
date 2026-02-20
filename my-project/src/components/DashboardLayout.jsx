import TopNavBar from "../components/TopNavBar";
import TopBar from "../components/TopBar";
import MobileBottomNav from "../components/MobileBottomNav";

export default function DashboardLayout({ children, query, setQuery }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a1224]">

      {/* Fixed Top Navbar with real-time search */}
      <TopNavBar query={query} setQuery={setQuery} />

      {/* Top Advertisement */}
      <div className="mt-20">
        <TopBar />
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 pb-32">
        {children}
      </main>

      {/* Bottom Navigation */}
      <MobileBottomNav />
    </div>
  );
}