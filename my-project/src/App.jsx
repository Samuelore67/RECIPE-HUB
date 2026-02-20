import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";

import About from "./pages/About";
import Chef from "./pages/Chef";
import Menu from "./pages/Menu";
import Recipes from "./pages/Recipes";
import Contact from "./pages/Contact";
import Home from "./pages/Home";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";


/* ===== PUBLIC LAYOUT (HAS NAVBAR + FOOTER) ===== */
function PublicLayout({ children }) {
  return (
    <>
      <NavBar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}


function App() {
  return (
    <AuthProvider>

      <Routes>

        {/* ===== PUBLIC PAGES WITH NAVBAR ===== */}

        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/chef" element={<PublicLayout><Chef /></PublicLayout>} />
        <Route path="/menu" element={<PublicLayout><Menu /></PublicLayout>} />
        <Route path="/recipes" element={<PublicLayout><Recipes /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
        <Route path="/signin" element={<PublicLayout><SignIn /></PublicLayout>} />
        <Route path="/signup" element={<PublicLayout><SignUp /></PublicLayout>} />


        {/* ===== DASHBOARD WITHOUT NAVBAR ===== */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

      </Routes>

    </AuthProvider>
  );
}

export default App;
