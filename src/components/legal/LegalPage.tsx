"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ChevronRight,
  Cookie,
  FileText,
  ReceiptText,
  Scale,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { LegalDocument } from "@/data/legal/legal-content";

interface LegalPageProps {
  document: LegalDocument;
}

const ICONS = {
  scale: Scale,
  shield: ShieldCheck,
  cookie: Cookie,
  alert: AlertTriangle,
  receipt: ReceiptText,
  file: FileText,
};

export default function LegalPage({ document }: LegalPageProps) {
  const Icon = ICONS[document.icon];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-text">
      <Navbar />

      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          {/* Breadcrumb */}
          <div className="mb-8 flex items-center gap-2 text-sm">
            <Link
              href="/"
              className="text-white/60 transition-colors hover:text-accent"
            >
              Home
            </Link>

            <ChevronRight className="h-4 w-4 text-white/40" />

            <span className="text-white/90">{document.title}</span>
          </div>

          <div className="max-w-4xl">
            <div className="mb-6 flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10">
                <Icon className="h-8 w-8 text-accent" />
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                {document.title}
              </h1>
            </div>

            <p className="max-w-4xl text-base leading-7 text-white/65 sm:text-lg">
              {document.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm">
                <span className="font-semibold text-accent">
                  Effective Date:
                </span>{" "}
                <span className="text-white/70">
                  {document.effectiveDate}
                </span>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm">
                <span className="font-semibold text-accent">
                  Governing Law:
                </span>{" "}
                <span className="text-white/70">
                  {document.governingLaw}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Table of Contents */}
        <section className="mb-10 rounded-2xl border border-[#E5E7EB] bg-white p-7 shadow-sm sm:p-8">
          <h2 className="mb-6 text-lg font-extrabold uppercase tracking-widest text-navy">
            Table of Contents
          </h2>

          <div className="grid gap-x-10 gap-y-2 md:grid-cols-2">
            {document.sections.map((section) => (
              <a
                key={section.number}
                href={`#section-${section.number}`}
                className="group flex items-start gap-3 py-1.5 text-[15px] text-[#52627A] transition-colors hover:text-accent"
              >
                <span className="min-w-[25px] font-semibold text-accent">
                  {section.number}.
                </span>

                <span className="group-hover:text-accent">
                  {section.title}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Legal Sections */}
        <div className="space-y-8">
          {document.sections.map((section) => (
            <section
              key={section.number}
              id={`section-${section.number}`}
              className="scroll-mt-24 rounded-2xl border border-[#E5E7EB] bg-white p-7 shadow-sm sm:p-10"
            >
              <div className="mb-7 flex items-center gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-lg font-bold text-accent">
                  {section.number}
                </div>

                <h2 className="text-xl font-extrabold text-navy sm:text-2xl">
                  {section.title}
                </h2>
              </div>

              <div className="space-y-5 text-[16px] leading-8 text-[#405675]">
                {section.paragraphs?.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="ml-5 list-disc space-y-2">
                    {section.bullets.map((bullet, index) => (
                      <li key={index} className="pl-2">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* Legal Notice */}
        <div className="mt-10 rounded-2xl border border-navy/10 bg-navy p-7 text-white sm:p-8">
          <h3 className="mb-3 text-lg font-bold">Important Notice</h3>

          <p className="text-sm leading-7 text-white/70">
            This document is intended to explain the terms, policies, and
            practices applicable to the SOI Platform. Nothing on this page
            constitutes legal advice to any individual user. Users should
            obtain independent professional advice where appropriate.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}