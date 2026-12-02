"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Send,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

/**
 * Dark timber (#3F2305) contact & monograph closing footer with alabaster (#F5F5F5)
 * typography, interactive inquiry form, direct email copy, and LinkedIn / PDF links.
 */
export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "Architectural Inquiry / Studio Collaboration",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const mailtoSubject = encodeURIComponent(
      `[Portfolio] ${formState.subject} — ${formState.name}`
    );
    const mailtoBody = encodeURIComponent(
      `From: ${formState.name} (${formState.email})\n\n${formState.message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <footer
      id="contact"
      className="bg-[#3F2305] text-[#F5F5F5]"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        {/* Top Index Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#DFD7BF]/25 pb-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#DFD7BF]">
              04 / Contact &amp; Inquiries
            </span>
            <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Let&apos;s Discuss Architecture &amp; Design
            </h2>
          </div>

          <a
            href={PERSONAL_INFO.pdfHref}
            download={PERSONAL_INFO.pdfFilename}
            className="inline-flex items-center gap-2 border border-[#DFD7BF] bg-[#F2EAD3] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#3F2305] transition-colors hover:bg-[#F5F5F5]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Download Full PDF Portfolio</span>
          </a>
        </div>

        {/* Two-Column Contact Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 5 Columns: Direct Channels & Monograph Colophon */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm leading-relaxed text-[#F5F5F5]/85 sm:text-[15px]">
                Open to architectural internship opportunities, collaborative
                design competitions, 3D visualization commissions, and academic
                dialogue across Saudi Arabia and beyond.
              </p>

              {/* Direct Contact Cards */}
              <div className="mt-8 space-y-4">
                <div className="border border-[#DFD7BF]/30 bg-[#F5F5F5]/5 p-5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DFD7BF]">
                    Direct Email
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex items-center gap-2 text-base font-medium text-[#F5F5F5] hover:text-[#F2EAD3] hover:underline"
                    >
                      <Mail className="h-4 w-4 text-[#DFD7BF]" />
                      <span>{PERSONAL_INFO.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 border border-[#DFD7BF]/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#F2EAD3] transition-colors hover:bg-[#F5F5F5] hover:text-[#3F2305]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-[#DFD7BF]/30 bg-[#F5F5F5]/5 p-5 transition-colors hover:border-[#F2EAD3] hover:bg-[#F5F5F5]/10"
                >
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DFD7BF]">
                      Professional Network
                    </div>
                    <div className="mt-1.5 text-base font-medium text-[#F5F5F5] group-hover:text-[#F2EAD3]">
                      {PERSONAL_INFO.linkedinLabel}
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#DFD7BF] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-[#DFD7BF]/25 pt-5 text-xs text-[#DFD7BF]/90">
              <div className="font-semibold uppercase tracking-[0.18em] text-[#F2EAD3]">
                {PERSONAL_INFO.institution}
              </div>
              <div className="mt-1">
                {PERSONAL_INFO.academicStanding} · ID {PERSONAL_INFO.universityId} ·{" "}
                {PERSONAL_INFO.location}
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Clean Architectural Contact Form */}
          <div className="border border-[#DFD7BF]/30 bg-[#F5F5F5]/5 p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-[#DFD7BF]/25 pb-3">
              <span className="font-serif text-2xl font-medium text-[#F5F5F5]">
                Send a Message
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#DFD7BF]">
                Direct Dispatch
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DFD7BF]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder="Full Name / Studio"
                    className="mt-2 w-full border border-[#DFD7BF]/35 bg-[#3F2305] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#DFD7BF]/50 focus:border-[#F2EAD3] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DFD7BF]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder="name@example.com"
                    className="mt-2 w-full border border-[#DFD7BF]/35 bg-[#3F2305] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#DFD7BF]/50 focus:border-[#F2EAD3] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DFD7BF]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, subject: e.target.value }))
                  }
                  className="mt-2 w-full border border-[#DFD7BF]/35 bg-[#3F2305] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#DFD7BF]/50 focus:border-[#F2EAD3] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DFD7BF]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, message: e.target.value }))
                  }
                  placeholder="Share project details, internship inquiries, or collaboration notes..."
                  className="mt-2 w-full border border-[#DFD7BF]/35 bg-[#3F2305] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#DFD7BF]/50 focus:border-[#F2EAD3] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-[#F2EAD3] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3F2305] transition-colors hover:bg-[#F5F5F5]"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Compose Inquiry</span>
                </button>

                {submitted && (
                  <span className="text-xs text-[#F2EAD3]">
                    Opening email client for {PERSONAL_INFO.email}…
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#DFD7BF]/20 pt-6 text-[11px] uppercase tracking-[0.2em] text-[#DFD7BF]/80">
          <span>© 2026 {PERSONAL_INFO.name}</span>
          <span>{PERSONAL_INFO.portfolioEdition}</span>
        </div>
      </div>
    </footer>
  );
}
