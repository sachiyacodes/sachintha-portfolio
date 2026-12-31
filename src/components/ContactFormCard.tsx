"use client";

import { motion, useReducedMotion } from "motion/react";
import { type FormEvent, useRef, useState } from "react";
import { CopyEmail } from "@/components/CopyEmail";
import { resumeData } from "@/data/resume";

const TOPICS = ["an internship", "a job", "a project", "your research", "something else"];

type Field = "name" | "email" | "message";

const inline =
  "min-w-0 rounded-lg border-b-2 bg-[#FFF3E4] px-2.5 py-1 font-semibold text-[#09090B] placeholder:font-normal placeholder:text-[#7A5B45] focus:border-[#C2410C] focus:bg-[#FFE8CC] focus:outline-none";

function PaperPlane() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="h-full w-full">
      <path d="M4 30 L60 4 L44 60 L28 40 Z" fill="#F2792B" />
      <path d="M60 4 L28 40 V58 L36 49" fill="#C2410C" />
      <path d="M4 30 L60 4 L28 40 Z" fill="#FBC98B" />
    </svg>
  );
}

/* The form is the letter itself: what you fill in is what opens in your email app */
export function ContactFormCard() {
  const reduced = useReducedMotion();
  const formRef = useRef<HTMLFormElement | null>(null);
  const letterRef = useRef<HTMLDivElement | null>(null);
  const [values, setValues] = useState({ name: "", company: "", email: "", message: "" });
  const [topic, setTopic] = useState(TOPICS[0]);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [opened, setOpened] = useState(false);

  const set = (key: keyof typeof values, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = values.name.trim();
    const company = values.company.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    const found: Partial<Record<Field, string>> = {};
    if (!name) found.name = "Add your name.";
    if (!message) found.message = "Write a short message.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) found.email = "Add an email address I can reply to.";
    setErrors(found);
    const first = (["name", "message", "email"] as Field[]).find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const from = company ? `${name} from ${company}` : name;
    const subject = encodeURIComponent(`Portfolio: ${topic === "something else" ? "hello" : topic} (${from})`);
    const body = encodeURIComponent(
      `Hi Sachintha,\n\nI'm ${from}. I'd like to talk about ${topic}.\n\n${message}\n\nYou can reach me at ${email}.\n\n${name}`,
    );
    setOpened(true);
    letterRef.current?.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
    window.setTimeout(
      () => {
        window.location.href = `mailto:${resumeData.email}?subject=${subject}&body=${body}`;
      },
      reduced ? 0 : 650,
    );
  };

  const problems = (["name", "message", "email"] as Field[]).filter((k) => errors[k]);
  const border = (k: Field) => (errors[k] ? "border-[#B91C1C]" : "border-[#F2A65E]");

  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div className="flex flex-col justify-between gap-10 text-[#09090B]">
        <div>
          <h1 className="text-[2.75rem] leading-[0.98] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[4.75rem]">
            Say hello.
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-pretty">
            Hiring an intern, starting a project, or curious about one of my results? I&apos;d like to hear about it.
          </p>
        </div>
        <div>
          <p className="text-base">Prefer to write it yourself?</p>
          <a
            href={`mailto:${resumeData.email}`}
            className="mt-1 block text-xl font-semibold tracking-[-0.02em] underline-offset-4 hover:underline sm:text-2xl"
          >
            {resumeData.email}
          </a>
          <div className="mt-4">
            <CopyEmail className="bg-black/10 hover:bg-black/20" />
          </div>
        </div>
      </div>

      <motion.div
        ref={letterRef}
        initial={reduced ? false : { opacity: 0, y: 60, rotate: 3 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 15, delay: 0.15 }}
        className="relative rounded-[24px] bg-white p-6 text-[#09090B] shadow-[0_30px_70px_-30px_rgba(90,32,10,0.45)] sm:p-10"
      >
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={
            opened && !reduced
              ? { x: [0, -14, 260], y: [0, 12, -420], rotate: [0, -10, 18], opacity: [1, 1, 0] }
              : { x: 0, y: 0, rotate: 0, opacity: 1 }
          }
          transition={opened ? { duration: 1, times: [0, 0.25, 1], ease: "easeIn" } : { type: "spring", stiffness: 200, damping: 16 }}
          className="pointer-events-none absolute -top-6 right-6 h-14 w-14 sm:-top-8 sm:right-10 sm:h-20 sm:w-20"
        >
          <PaperPlane />
        </motion.div>

        {opened ? (
          <div className="flex min-h-[420px] flex-col items-start justify-center">
            <h2 className="text-4xl font-semibold tracking-[-0.035em]">One last step: press send.</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed">
              Your letter should be open in your email app. It hasn&apos;t been sent yet. If nothing opened, copy my address
              and write to me directly.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CopyEmail className="bg-[#09090B] text-white hover:bg-[#2B2422]" />
              <button
                type="button"
                onClick={() => setOpened(false)}
                className="min-h-11 cursor-pointer rounded-2xl bg-black/[0.07] px-5 text-sm font-semibold hover:bg-black/[0.12]"
              >
                Back to my letter
              </button>
            </div>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="text-lg leading-[2.4] sm:text-xl sm:leading-[2.4]">
            <p>Hi Sachintha,</p>
            <p className="mt-2">
              I&apos;m{" "}
              <input
                name="name"
                aria-label="Your name"
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                autoComplete="name"
                placeholder="your name"
                value={values.name}
                onChange={(e) => set("name", e.target.value)}
                className={`${inline} ${border("name")} w-[11rem] max-w-full leading-normal`}
              />{" "}
              from{" "}
              <input
                name="company"
                aria-label="Company or university, optional"
                autoComplete="organization"
                placeholder="company (optional)"
                value={values.company}
                onChange={(e) => set("company", e.target.value)}
                className={`${inline} w-[13rem] max-w-full border-[#F2A65E] leading-normal`}
              />
            </p>

            <fieldset className="mt-2">
              <legend>I&apos;d like to talk about</legend>
              <div className="mt-1 flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <label key={t} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="topic"
                      value={t}
                      checked={topic === t}
                      onChange={() => setTopic(t)}
                      className="peer absolute inset-0 cursor-pointer opacity-0"
                    />
                    <motion.span
                      initial={false}
                      animate={{ scale: topic === t && !reduced ? [1, 1.09, 1] : 1 }}
                      transition={{ duration: 0.3 }}
                      className={`block rounded-full px-4 py-2 text-base leading-normal font-semibold transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#C2410C] ${
                        topic === t ? "bg-[#09090B] text-white" : "bg-black/[0.06] hover:bg-black/[0.11]"
                      }`}
                    >
                      {t}
                    </motion.span>
                  </label>
                ))}
              </div>
            </fieldset>

            <textarea
              name="message"
              aria-label="Your message"
              aria-required="true"
              aria-invalid={Boolean(errors.message)}
              rows={4}
              placeholder="Tell me a little about it..."
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
              className={`mt-5 block w-full resize-y rounded-xl border-b-2 bg-[#FFF3E4] p-4 leading-relaxed placeholder:text-[#7A5B45] focus:border-[#C2410C] focus:bg-[#FFE8CC] focus:outline-none ${border("message")}`}
            />

            <p className="mt-3">
              You can reach me at{" "}
              <input
                name="email"
                type="email"
                aria-label="Your email address"
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                autoComplete="email"
                placeholder="your email"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                className={`${inline} ${border("email")} w-[17rem] max-w-full leading-normal`}
              />
            </p>

            <div role="alert" className="text-base leading-relaxed font-semibold text-[#B91C1C]">
              {problems.length > 0 && <p className="mt-3">{problems.map((k) => errors[k]).join(" ")}</p>}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 leading-normal">
              <motion.button
                type="submit"
                whileHover={reduced ? undefined : { y: -3 }}
                whileTap={reduced ? undefined : { scale: 0.96 }}
                transition={{ type: "spring", stiffness: 500, damping: 16 }}
                className="min-h-14 cursor-pointer rounded-2xl bg-[#09090B] px-7 text-base font-semibold text-white hover:bg-[#2B2422]"
              >
                Open in my email
              </motion.button>
              <p className="text-sm text-[#524B4B]">You&apos;ll get to read it before sending.</p>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
