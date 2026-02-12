import { FcGoogle } from "react-icons/fc";
import { useAuth } from "../context/AuthContext";

function GoogleButton() {
  const { loginWithGoogle } = useAuth();

  return (
    <button
      onClick={loginWithGoogle}
      className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white text-black font-medium shadow hover:scale-105 transition"
    >
      <FcGoogle size={22} />
      Continue with Google
    </button>
  );
}

export default GoogleButton;
