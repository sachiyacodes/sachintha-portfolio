"use client";

import { Check, ChevronDown, Copy, Mail, Send } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";

const TOPIC_OPTIONS = [
  "Data Science / ML Internship or Role",
  "Analytics & SQL Engineering Role",
  "Full-Stack Software Engineering Role",
  "Dataset, Research, or Case-Study Question",
  "General Conversation",
];

export function ContactFormCard() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState(TOPIC_OPTIONS[0]);
  const [topicOpen, setTopicOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setTopicOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTopicOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("sachiyaonyt@gmail.com");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      /* ignore */
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!firstName.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, email address, and a brief message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(" ");
    const orgPart = organization.trim() ? ` (${organization.trim()})` : "";
    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${fullName}${orgPart}`);
    const body = encodeURIComponent(
      `Hi Sachintha,\n\n${message.trim()}\n\n—\n${fullName}${orgPart}\n${email.trim()}`,
    );

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      window.location.href = `mailto:sachiyaonyt@gmail.com?subject=${subject}&body=${body}`;
    }, 280);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
      {/* Left Editorial Column on Warm Gradient */}
      <div className="flex flex-col justify-between pt-2 lg:min-h-[540px] lg:py-6">
        <div>
          <span className="id-tag-clipped inline-flex items-center border border-[#09090B]/35 bg-white/45 px-3 py-1 font-mono text-xs font-medium tracking-[0.12em] text-[#09090B] uppercase backdrop-blur-xs">
            CONTACT · KANDY, SRI LANKA
          </span>

          <h1 className="mt-5 text-3xl leading-[1.06] font-semibold tracking-[-0.035em] text-[#09090B] sm:text-5xl">
            Start a conversation about a role, dataset, or system.
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-[#221C1A]">
            Whether you&apos;re hiring for Data Science, Analytics, or Software
            Engineering — or want to walk through an evaluation report — I reply
            promptly.
          </p>
        </div>

        <div className="mt-10 border-t border-black/15 pt-6">
          <span className="id-tag-clipped inline-flex items-center border border-[#09090B]/30 bg-white/40 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-[0.11em] text-[#09090B] uppercase">
            OR EMAIL DIRECTLY
          </span>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a
              href="mailto:sachiyaonyt@gmail.com"
              className="inline-flex items-center gap-2 font-mono text-base font-semibold text-[#09090B] underline decoration-black/30 underline-offset-4 transition-opacity hover:opacity-75 sm:text-lg"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>sachiyaonyt@gmail.com</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-black/18 bg-white/70 px-3 font-mono text-xs font-medium text-[#09090B] transition-colors duration-180 hover:bg-white"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Rounded White Form Card (Ref 76s–86s) */}
      <div className="rounded-[24px] border border-black/[0.08] bg-white p-6 text-[#09090B] shadow-[0_28px_72px_-24px_rgba(90,32,10,0.28)] sm:p-8 lg:p-9">
        {submitted ? (
          <div className="py-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-800">
              <Check className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#09090B]">
              Draft prepared in your email client
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#524B4B]">
              Your message to <strong>sachiyaonyt@gmail.com</strong> has been
              formatted and opened. If your browser didn&apos;t launch an email app
              automatically, you can copy the address directly or send another
              message below.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#09090B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#262626]"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{copiedEmail ? "Email Copied" : "Copy sachiyaonyt@gmail.com"}</span>
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex min-h-11 items-center rounded-xl border border-black/15 bg-[#F5F3F2] px-4 py-2.5 text-sm font-medium text-[#09090B] transition-colors hover:bg-[#EAE6E4]"
              >
                Edit message
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-first-name"
                  className="block font-mono text-xs font-medium tracking-[0.06em] text-[#524B4B] uppercase"
                >
                  First name *
                </label>
                <input
                  id="contact-first-name"
                  name="firstName"
                  type="text"
                  required
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Alex"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD9D7] bg-[#FAF9F8] px-3.5 text-sm text-[#09090B] placeholder:text-[#8C8280] transition-colors duration-180 focus:border-[#09090B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-last-name"
                  className="block font-mono text-xs font-medium tracking-[0.06em] text-[#524B4B] uppercase"
                >
                  Last name
                </label>
                <input
                  id="contact-last-name"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Perera"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD9D7] bg-[#FAF9F8] px-3.5 text-sm text-[#09090B] placeholder:text-[#8C8280] transition-colors duration-180 focus:border-[#09090B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-medium tracking-[0.06em] text-[#524B4B] uppercase"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD9D7] bg-[#FAF9F8] px-3.5 text-sm text-[#09090B] placeholder:text-[#8C8280] transition-colors duration-180 focus:border-[#09090B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-org"
                  className="block font-mono text-xs font-medium tracking-[0.06em] text-[#524B4B] uppercase"
                >
                  Organization / Team
                </label>
                <input
                  id="contact-org"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company or University"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#DFD9D7] bg-[#FAF9F8] px-3.5 text-sm text-[#09090B] placeholder:text-[#8C8280] transition-colors duration-180 focus:border-[#09090B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Custom Animated Dropdown Select (Ref 81s–83s) */}
            <div ref={dropdownRef} className="relative">
              <span
                id="contact-topic-label"
                className="block font-mono text-xs font-medium tracking-[0.06em] text-[#524B4B] uppercase"
              >
                Role or topic
              </span>
              <button
                type="button"
                aria-labelledby="contact-topic-label"
                aria-haspopup="listbox"
                aria-expanded={topicOpen}
                onClick={() => setTopicOpen((o) => !o)}
                className="mt-1.5 flex h-11 w-full items-center justify-between rounded-xl border border-[#DFD9D7] bg-[#FAF9F8] px-3.5 text-left text-sm font-medium text-[#09090B] transition-colors duration-180 hover:border-[#B8B0AD] focus:border-[#09090B] focus:bg-white"
              >
                <span className="truncate">{topic}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-[#524B4B] transition-transform duration-200 ${
                    topicOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                role="listbox"
                aria-labelledby="contact-topic-label"
                style={{
                  opacity: topicOpen ? 1 : 0,
                  maxHeight: topicOpen ? "320px" : "0px",
                  transform: topicOpen
                    ? "translate3d(0, 0, 0) scale(1)"
                    : "translate3d(0, -4px, 0) scale(0.99)",
                  pointerEvents: topicOpen ? "auto" : "none",
                }}
                className={`overflow-hidden rounded-xl border bg-white transition-all duration-220 ${
                  topicOpen
                    ? "mt-2 border-[#DFD9D7] p-1.5 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.18)]"
                    : "mt-0 border-transparent p-0"
                }`}
              >
                {TOPIC_OPTIONS.map((opt) => {
                  const selected = opt === topic;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        setTopic(opt);
                        setTopicOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors duration-150 ${
                        selected
                          ? "bg-[#F5F3F2] font-semibold text-[#09090B]"
                          : "text-[#383230] hover:bg-[#FAF9F8]"
                      }`}
                    >
                      <span>{opt}</span>
                      {selected && (
                        <Check className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs font-medium tracking-[0.06em] text-[#524B4B] uppercase"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, team, or project you'd like to discuss..."
                className="mt-1.5 w-full resize-y rounded-xl border border-[#DFD9D7] bg-[#FAF9F8] p-3.5 text-sm text-[#09090B] placeholder:text-[#8C8280] transition-colors duration-180 focus:border-[#09090B] focus:bg-white focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-xl border border-red-700/25 bg-red-500/10 px-3.5 py-2.5 text-sm font-medium text-red-900"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#09090B] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#262626] active:scale-[0.99] disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{submitting ? "Preparing message..." : "Send message"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
