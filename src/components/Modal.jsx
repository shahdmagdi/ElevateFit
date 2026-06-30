import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ onClose, children, maxWidth = "max-w-lg" }) {
  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center px-4 py-10 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className={`bg-bg-card border border-bg-border rounded-2xl w-full ${maxWidth} p-8 relative my-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-500 hover:text-white transition"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>
  );
}