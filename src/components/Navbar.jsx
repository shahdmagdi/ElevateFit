import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Zap, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Awareness", path: "/awareness" },
  { name: "Exercises", path: "/exercises" },
  { name: "Diet Plan", path: "/diet-plan" },
  { name: "Progress", path: "/progress" },
  { name: "Dashboard", path: "/dashboard" },
  { name: "Transformation", path: "/transformation" },
  { name: "Contact Us", path: "/contact" },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate("/");
  };

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur border-b border-bg-border">
      <div className="max-w-[1850px] mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
        <Link to="/" className="flex items-center gap-2 shrink-0" onClick={handleNavClick}>
          <span className="bg-lime-accent rounded-lg p-1.5 flex items-center justify-center">
            <Zap className="w-5 h-5 text-black fill-black" />
          </span>
          <span className="font-extrabold text-lg tracking-tight">ELEVATE FIT</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? "text-lime-accent"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5 shrink-0">
          {user ? (
            <>
              <span className="text-sm font-semibold text-white">{user.name}</span>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-gray-300 hover:text-white transition-colors">
                Log in
              </Link>
              <Link
                to="/login"
                className="bg-lime-accent text-black text-sm font-semibold px-5 py-2.5 rounded-lg hover:brightness-95 transition"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          className="lg:hidden text-gray-300 hover:text-white p-1"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-bg-border bg-[#0A0A0A] px-5 pb-6 pt-2">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={handleNavClick}
                className={`py-3 text-base font-medium border-b border-bg-border/60 last:border-0 ${
                  location.pathname === link.path ? "text-lime-accent" : "text-gray-300"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 mt-5">
            {user ? (
              <>
                <span className="text-sm font-semibold text-white">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-left text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={handleNavClick}
                  className="text-center border border-bg-border rounded-lg py-3 text-sm text-gray-200"
                >
                  Log in
                </Link>
                <Link
                  to="/login"
                  onClick={handleNavClick}
                  className="text-center bg-lime-accent text-black text-sm font-semibold py-3 rounded-lg"
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
