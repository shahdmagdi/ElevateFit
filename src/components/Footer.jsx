import { Link } from "react-router-dom";
import { Zap, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-bg-border bg-[#0A0A0A] px-8 py-14">
      <div className="max-w-[1850px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <span className="bg-lime-accent rounded-lg p-1.5 flex items-center justify-center">
              <Zap className="w-5 h-5 text-black fill-black" />
            </span>
            <span className="font-extrabold text-lg tracking-tight">ELEVATE FIT</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Egypt's health platform to fight obesity and diabetes through awareness,
            tracking, diet, and exercise.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-lime-accent transition-colors">Home</Link></li>
            <li><Link to="/awareness" className="hover:text-lime-accent transition-colors">Awareness</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4">Resources</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link to="/progress" className="hover:text-lime-accent transition-colors">Progress Tracker</Link></li>
            <li><Link to="/transformation" className="hover:text-lime-accent transition-colors">Transformations</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-lime-accent" /> hello@elevatefit.eg
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-lime-accent" /> +20 100 123 4567
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
