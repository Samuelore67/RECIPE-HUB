import { useRef, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import gsap from "gsap";
import AuthLayout from "../components/AuthLayout";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function SignIn() {
  const btnRef = useRef(null);
  const { loginWithGoogle, loginWithEmail, user } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect to Dashboard if already logged in
  if (user) navigate("/dashboard");

  // Hover Animations
  const handleHover = () =>
    gsap.to(btnRef.current, { scale: 1.05, duration: 0.25 });
  const handleLeave = () =>
    gsap.to(btnRef.current, { scale: 1, duration: 0.25 });

  // Email/Password SignIn
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginWithEmail(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError("Failed to sign in. Check your credentials.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to continue exploring recipes"
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* GOOGLE SIGN IN */}
        <button
          type="button"
          onClick={() =>
            loginWithGoogle().then(() => navigate("/dashboard"))
          }
          className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white text-black font-medium shadow hover:scale-105 transition"
        >
          <FcGoogle size={20} />
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4">
          <span className="h-px bg-white/20 flex-1" />
          <span className="text-xs text-gray-400">OR</span>
          <span className="h-px bg-white/20 flex-1" />
        </div>

        {/* Email/Password Sign In */}
        {error && (
          <p className="text-red-500 text-sm text-center">{error}</p>
        )}
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
        />

        {/* Submit Button */}
        <button
          ref={btnRef}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold shadow-lg disabled:opacity-50"
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>

        <p className="text-center text-gray-400 text-sm">
          Don’t have an account?{" "}
          <NavLink to="/signup" className="text-orange-400 hover:underline">
            Sign Up
          </NavLink>
        </p>
      </form>
    </AuthLayout>
  );
}

export default SignIn;
