import { useState } from "react";
import { Mail, Phone, MapPin, ChevronDown } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: "General", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", topic: "General", message: "" });
  };

  return (
    <div className="px-8 pt-16 pb-28 max-w-[1850px] mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h1 className="text-5xl font-extrabold mb-6">Get in touch</h1>
        <p className="text-gray-400 text-lg">Have a question or feedback? We'd love to hear from you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto mb-14">
        <div className="bg-bg-card border border-bg-border rounded-2xl p-8 text-center">
          <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl flex items-center justify-center mx-auto mb-4">
            <Mail className="w-5 h-5 text-lime-accent" />
          </div>
          <div className="text-gray-400 text-sm mb-1">Email</div>
          <div className="font-bold">hello@elevatefit.eg</div>
        </div>
        <div className="bg-bg-card border border-bg-border rounded-2xl p-8 text-center">
          <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl flex items-center justify-center mx-auto mb-4">
            <Phone className="w-5 h-5 text-lime-accent" />
          </div>
          <div className="text-gray-400 text-sm mb-1">Phone</div>
          <div className="font-bold">+20 100 123 4567</div>
        </div>
        <div className="bg-bg-card border border-bg-border rounded-2xl p-8 text-center">
          <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-5 h-5 text-lime-accent" />
          </div>
          <div className="text-gray-400 text-sm mb-1">Location</div>
          <div className="font-bold">Cairo, Egypt</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div className="bg-bg-card border border-bg-border rounded-2xl p-8">
          <h3 className="text-xl font-bold mb-6">Send a message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="contact-name" className="sr-only">Your name</label>
              <input
                id="contact-name"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="sr-only">Your email</label>
              <input
                id="contact-email"
                placeholder="Your email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500"
              />
            </div>

            <div>
              <label htmlFor="contact-topic" className="sr-only">Topic</label>
              <div className="relative">
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full appearance-none bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 pr-10 outline-none focus:border-lime-accent text-white cursor-pointer"
                >
                  <option value="General">General</option>
                  <option value="Support">Support</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Feedback">Feedback</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">Your message</label>
              <textarea
                id="contact-message"
                placeholder="Your message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                className="w-full bg-[#1a1a1a] border border-bg-border rounded-lg px-4 py-3 outline-none focus:border-lime-accent placeholder:text-gray-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-lime-accent text-black font-bold py-4 rounded-lg hover:brightness-95 transition"
            >
              {sent ? "Message sent ✓" : "Send message"}
            </button>
          </form>
        </div>

        <div className="bg-bg-card border border-bg-border rounded-2xl overflow-hidden flex flex-col">
          <div className="flex-1 flex flex-col items-center justify-center text-center min-h-[280px]">
            <MapPin className="w-7 h-7 text-lime-accent mb-3" />
            <div className="font-bold text-lg">Cairo, Egypt</div>
            <div className="text-gray-500 text-sm">Map placeholder</div>
          </div>
          <div className="border-t border-bg-border p-6">
            <h4 className="font-bold mb-1">Visit us</h4>
            <p className="text-gray-400 text-sm">Open Sunday–Thursday, 9:00 AM – 6:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}
