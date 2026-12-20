import { useState, FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import Confetti from "./Confetti";
import { LogoTile } from "./Nav";

const CONTACT_ITEMS = [
  {
    label: "Email",
    value: "shrivastvshubham@gmail.com",
    href: "mailto:shrivastvshubham@gmail.com",
    iconSrc: "/icons/contact/email.png",
    iconAlt: "Gmail",
    color: "#ff5b57",
  },
  {
    label: "Phone",
    value: "+91 8828249405",
    href: "tel:+918828249405",
    iconSrc: "/icons/contact/phone.png",
    iconAlt: "Phone",
    color: "#12b3a4",
  },
  {
    label: "GitHub",
    value: "github.com/shubham-shri1301",
    href: "https://github.com/shubham-shri1301",
    iconSrc: "/icons/contact/github.png",
    iconAlt: "GitHub",
    color: "#6b5be6",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/shubham-shrivastava-11a16422a",
    href: "https://www.linkedin.com/in/shubham-shrivastava-11a16422a",
    iconSrc: "/icons/contact/linkedin.png",
    iconAlt: "LinkedIn",
    color: "#3aa0ff",
  },
  {
    label: "Location",
    value: "Mumbai, India",
    href: undefined,
    iconSrc: "/icons/contact/location.png",
    iconAlt: "Location",
    color: "#ffc531",
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:shrivastvshubham@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section id="contact" className="relative py-20 overflow-hidden">
        <Confetti type="triangle" color="#12b3a4" size={26} className="top-12 left-[10%]" />
        <Confetti type="squiggle" color="#ff5b57" size={38} className="bottom-16 right-[8%]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal text-cream border-[3px] border-ink rounded-full shadow-hard-sm mb-4">
              <Mail size={14} />
              <span className="text-sm font-bold">Get in touch</span>
            </div>
            <h2 className="font-display font-[800] text-4xl sm:text-5xl text-ink">
              Let's build something{" "}
              <span className="marker-highlight marker-coral">loud.</span>
            </h2>
            <a href="https://queen-jewellery-28l9.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex mt-5 px-4 py-2 bg-cream text-ink text-sm font-bold border-[3px] border-teal rounded-full shadow-hard-sm">
              Live project: Queen Jewellery
            </a>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Contact pills / cards */}
            <div className="lg:col-span-5 space-y-4">
              {CONTACT_ITEMS.map((item) => {
                const inner = (
                  <div className="flex items-center gap-4 bg-cream border-[3px] border-ink rounded-xl p-4 shadow-hard-sm memphis-card">
                    <div
                      className="w-11 h-11 rounded-lg border-[3px] border-ink bg-cream flex items-center justify-center flex-shrink-0 p-1"
                    >
                      <img
                        src={item.iconSrc}
                        alt={item.iconAlt}
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-ink/50 uppercase tracking-wider">
                        {item.label}
                      </div>
                      <div className="font-bold text-sm text-ink truncate">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={item.label}>{inner}</div>
                );
              })}
            </div>

            {/* Client-side mailto form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 bg-cream border-[3px] border-ink rounded-2xl p-6 sm:p-8 shadow-hard space-y-5"
            >
              <div>
                <label htmlFor="contact-name" className="block text-sm font-bold text-ink mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 bg-cream border-[3px] border-ink rounded-xl text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-teal"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-bold text-ink mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 bg-cream border-[3px] border-ink rounded-xl text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-teal"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-bold text-ink mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your role or project..."
                  className="w-full px-4 py-2.5 bg-cream border-[3px] border-ink rounded-xl text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-teal resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 bg-coral text-cream font-bold border-[3px] border-ink rounded-full shadow-hard-sm memphis-card cursor-pointer"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-cream py-8 border-t-[3px] border-ink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-3 font-display font-bold text-lg text-cream"
          >
            <LogoTile size={32} />
            <span>Shubham Pramod Shrivastav</span>
          </a>
          <div className="text-sm text-cream/70">
            Built with React • {new Date().getFullYear()}
          </div>
          <nav aria-label="Social profiles" className="flex gap-4 text-sm">
            <a href="https://www.linkedin.com/in/shubham-shrivastava-11a16422a" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn</a>
            <a href="https://github.com/shubham-shri1301" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">GitHub</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
