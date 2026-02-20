import { useState, useEffect, useRef } from "react";
import { FcGoogle } from "react-icons/fc";
import gsap from "gsap";
import AuthLayout from "../components/AuthLayout";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function SignUp() {

  const btnRef = useRef(null);
  const navigate = useNavigate();
  const { user, loginWithGoogle, registerWithEmail } = useAuth();

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);

  // redirect if already logged in
  useEffect(()=>{
    if(user) navigate("/dashboard");
  },[user,navigate]);

  // animation
  const handleHover=()=>gsap.to(btnRef.current,{scale:1.05,duration:.25});
  const handleLeave=()=>gsap.to(btnRef.current,{scale:1,duration:.25});

  const handleSubmit = async (e)=>{
    e.preventDefault();

    if(!email.includes("@")){
      setError("Enter valid email");
      return;
    }

    if(password.length < 6){
      setError("Password must be at least 6 characters");
      return;
    }

    try{
      setError("");
      setLoading(true);

      await registerWithEmail(name,email,password);

      navigate("/dashboard");

    }catch(err){
      console.error(err);
      setError(err.message || "Signup failed");

    }finally{
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join RecipeHub and save your favorites"
    >

      <form className="space-y-5" onSubmit={handleSubmit}>

        {/* GOOGLE */}
        <button
          type="button"
          onClick={async()=>{
            try{
              await loginWithGoogle();
              navigate("/dashboard");
            }catch(e){
              setError(e.message);
            }
          }}
          className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white text-black font-medium shadow hover:scale-105 transition"
        >
          <FcGoogle size={22}/>
          Continue with Google
        </button>

        {/* divider */}
        <div className="flex items-center gap-4">
          <span className="h-px bg-white/20 flex-1"/>
          <span className="text-xs text-gray-400">OR</span>
          <span className="h-px bg-white/20 flex-1"/>
        </div>

        {error && (
          <p className="text-red-500 text-sm text-center">{error}</p>
        )}

        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={e=>setName(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-400 outline-none"
        />

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={e=>setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-400 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e=>setPassword(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:ring-2 focus:ring-orange-400 outline-none"
        />

        <button
          ref={btnRef}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        <p className="text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <NavLink to="/signin" className="text-orange-400 hover:underline">
            Sign In
          </NavLink>
        </p>

      </form>

    </AuthLayout>
  );
}

export default SignUp;
