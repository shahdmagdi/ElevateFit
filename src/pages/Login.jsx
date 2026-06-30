import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Zap, Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Modal from "../components/Modal";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    login(email);
    navigate("/dashboard");
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSent(true);
  };

  const closeForgot = () => {
    setShowForgot(false);
    setForgotSent(false);
    setForgotEmail("");
  };

  return (
    <div className="px-8 py-20 flex flex-col items-center">
      <div className="flex items-center gap-2 mb-10">
        <span className="bg-lime-accent rounded-lg p-2 flex items-center justify-center">
          <Zap className="w-6 h-6 text-black fill-black" />
        </span>
        <span className="font-extrabold text-2xl tracking-tight">ELEVATE FIT</span>
      </div>

      <div className="w-full max-w-md bg-bg-card border border-bg-border rounded-2xl p-8">
        <div className="flex bg-[#1a1a1a] rounded-xl p-1 mb-8">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition ${
              mode === "login" ? "bg-lime-accent text-black" : "text-gray-400"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode("register")}
            className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition ${
              mode === "register" ? "bg-lime-accent text-black" : "text-gray-400"
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="mb-5">
              <label className="text-sm text-gray-400 block mb-2">Full name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent"
              />
            </div>
          )}

          <div className="mb-5">
            <label className="text-sm text-gray-400 block mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent"
            />
          </div>

          <div className="mb-3">
            <label className="text-sm text-gray-400 block mb-2">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent"
            />
          </div>

          {mode === "login" && (
            <div className="text-right mb-6">
              <button
                type="button"
                onClick={() => setShowForgot(true)}
                className="text-lime-accent text-sm hover:underline"
              >
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-lime-accent text-black font-bold py-4 rounded-lg hover:brightness-95 transition mt-2"
          >
            {mode === "login" ? "Log in" : "Create account"}
          </button>
        </form>
      </div>

      {showForgot && (
        <Modal onClose={closeForgot} maxWidth="max-w-md">
          {forgotSent ? (
            <div className="text-center py-6">
              <Mail className="w-10 h-10 text-lime-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Check your inbox</h3>
              <p className="text-gray-400 text-sm">
                If an account exists for <span className="text-white">{forgotEmail}</span>, a reset link
                has been sent.
              </p>
            </div>
          ) : (
            <>
              <h3 className="text-xl font-bold mb-2">Reset your password</h3>
              <p className="text-gray-400 text-sm mb-6">
                Enter your email and we'll send you a reset link.
              </p>
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <input
                  type="email"
                  required
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
                />
                <button
                  type="submit"
                  className="w-full bg-lime-accent text-black font-bold py-4 rounded-lg hover:brightness-95 transition"
                >
                  Send reset link
                </button>
              </form>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}