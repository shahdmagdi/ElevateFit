import { useState } from "react";
import { ArrowRight, Send, CheckCircle2 } from "lucide-react";
import { transformations as initialTransformations, transformationFilters } from "../data/transformations";
import Modal from "../components/Modal";

export default function Transformation() {
  const [filter, setFilter] = useState("All");
  const [transformations, setTransformations] = useState(initialTransformations);
  const [activeStory, setActiveStory] = useState(null);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: "Weight Loss",
    duration: "",
    badge: "",
    quote: "",
    fullStory: "",
  });

  const filtered =
    filter === "All" ? transformations : transformations.filter((t) => t.category === filter);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.quote) return;
    setTransformations((prev) => [{ ...form }, ...prev]);
    setSubmitted(true);
    setForm({ name: "", category: "Weight Loss", duration: "", badge: "", quote: "", fullStory: "" });
    setTimeout(() => {
      setSubmitted(false);
      setShowSubmitForm(false);
    }, 1800);
  };

  return (
    <div className="px-8 pt-16 pb-28 max-w-[1850px] mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-5xl font-extrabold mb-6">
          Real Transformations, <span className="text-lime-accent">Real Results</span>
        </h1>
        <p className="text-gray-400 text-lg">
          Get inspired by Egyptians who took control of their health and changed their lives.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-14">
        {transformationFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${
              filter === f
                ? "bg-lime-accent text-black"
                : "bg-bg-card border border-bg-border text-gray-300 hover:border-gray-500"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
        {filtered.map((t) => (
          <div key={t.name + t.duration} className="bg-bg-card border border-bg-border rounded-2xl overflow-hidden">
            <div className="grid grid-cols-2 h-56">
              <div className="bg-[#1a1a1a] flex items-center justify-center text-gray-500 font-bold text-sm tracking-wide">
                BEFORE
              </div>
              <div className="bg-gradient-to-br from-[#2a3410] to-[#1a2008] flex items-center justify-center text-lime-accent font-bold text-sm tracking-wide">
                AFTER
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold">{t.name}</h3>
                {t.badge && (
                  <span className="text-xs bg-[#1a2400] border border-lime-accent text-lime-accent px-3 py-1 rounded-full font-semibold">
                    {t.badge}
                  </span>
                )}
              </div>
              <p className="text-gray-400 text-sm mb-4">{t.category}{t.duration ? ` · ${t.duration}` : ""}</p>
              <p className="text-gray-300 italic mb-5">"{t.quote}"</p>
              <button
                onClick={() => setActiveStory(t)}
                className="text-lime-accent font-semibold text-sm flex items-center gap-1.5 hover:gap-2.5 transition-all"
              >
                Read story <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-bg-card border border-bg-border rounded-2xl p-12 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Got a transformation to share?</h2>
        <p className="text-gray-400 mb-8">Inspire others by submitting your own before & after journey.</p>
        <button
          onClick={() => setShowSubmitForm(true)}
          className="bg-lime-accent text-black font-bold px-8 py-4 rounded-xl hover:brightness-95 transition"
        >
          Submit your transformation
        </button>
      </div>

      {activeStory && (
        <Modal onClose={() => setActiveStory(null)} maxWidth="max-w-2xl">
          <div className="flex items-center justify-between mb-1 pr-8">
            <h2 className="text-2xl font-extrabold">{activeStory.name}</h2>
            {activeStory.badge && (
              <span className="text-xs bg-[#1a2400] border border-lime-accent text-lime-accent px-3 py-1 rounded-full font-semibold shrink-0">
                {activeStory.badge}
              </span>
            )}
          </div>
          <p className="text-gray-400 text-sm mb-6">
            {activeStory.category}{activeStory.duration ? ` · ${activeStory.duration}` : ""}
          </p>
          <p className="text-gray-300 leading-relaxed whitespace-pre-line">
            {activeStory.fullStory || activeStory.quote}
          </p>
        </Modal>
      )}

      {showSubmitForm && (
        <Modal onClose={() => setShowSubmitForm(false)} maxWidth="max-w-lg">
          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-12 h-12 text-lime-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Thanks for sharing!</h3>
              <p className="text-gray-400 text-sm">Your transformation has been added below.</p>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-extrabold mb-1">Share your transformation</h2>
              <p className="text-gray-400 text-sm mb-6">
                Tell the community about your journey. This is added locally to the page for now.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent"
                  >
                    <option>Weight Loss</option>
                    <option>Muscle Gain</option>
                    <option>Diabetes Management</option>
                  </select>
                  <input
                    placeholder="Duration (e.g. 6 months)"
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    className="bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
                  />
                </div>
                <input
                  placeholder="Result badge (e.g. -10 kg)"
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
                />
                <input
                  placeholder="Short quote"
                  value={form.quote}
                  onChange={(e) => setForm({ ...form, quote: e.target.value })}
                  required
                  className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
                />
                <textarea
                  placeholder="Full story (optional)"
                  rows={4}
                  value={form.fullStory}
                  onChange={(e) => setForm({ ...form, fullStory: e.target.value })}
                  className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500 resize-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-lime-accent text-black font-bold py-4 rounded-lg hover:brightness-95 transition"
                >
                  <Send className="w-4 h-4" /> Submit
                </button>
              </form>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}