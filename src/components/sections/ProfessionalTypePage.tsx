"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  BriefcaseBusiness,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  HardHat,
  MapPin,
  MessageSquare,
  PenTool,
  Sofa,
  Users,
  Zap,
} from "lucide-react";
import {
  collection,
  getDocs,
  limit,
  query,
  where,
} from "firebase/firestore";

import { db } from "@/lib/firebase";
import { useAuth, ProfessionalProfile } from "@/lib/auth-context";
import {
  OTHER_PROFESSIONS,
  type ProfessionConfig,
} from "@/data/professions";

import JoinAsProfessionalButton from "@/components/auth/JoinAsProfessionalButton";
import ProfessionalCard from "@/components/marketplace/ProfessionalCard";
import AuthModal from "@/components/marketplace/AuthModal";

const ICONS = {
  Box,
  BriefcaseBusiness,
  Calculator,
  ClipboardList,
  HardHat,
  MessageSquare,
  PenTool,
  Sofa,
  Zap,
} as const;

export default function ProfessionalTypePage({
  profession,
}: {
  profession: ProfessionConfig;
}) {
  const { user, loading: authLoading } = useAuth();

  const [professionals, setProfessionals] = useState<
    ProfessionalProfile[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [hasMore, setHasMore] = useState(false);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authRedirect, setAuthRedirect] = useState<string | undefined>(
    undefined
  );

  const Icon =
    ICONS[profession.icon as keyof typeof ICONS] || Box;

  /*
   * ---------------------------------------------------------
   * FETCH PROFESSIONALS
   * ---------------------------------------------------------
   *
   * LOGGED OUT:
   *   - Read approved professionals
   *   - Filter by current profession
   *   - Fetch 4 to determine if more than 3 exist
   *   - Display only first 3
   *
   * LOGGED IN:
   *   - Read approved professionals
   *   - Filter by current profession
   *   - Display all matching professionals
   */
  useEffect(() => {
    if (authLoading) return;

    async function fetchProfessionals() {
      setLoading(true);
      setLoadError("");

      try {
        const professionalsRef = collection(db, "professionals");

        const q = user
          ? query(
              professionalsRef,
              where("status", "==", "approved"),
              where("profileCompleted", "==", true),
              where("professionalType", "==", profession.name)
            )
          : query(
              professionalsRef,
              where("status", "==", "approved"),
              where("profileCompleted", "==", true),
              where("professionalType", "==", profession.name),
              limit(4)
            );

        const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => ({
          uid: doc.id,
          ...doc.data(),
        })) as ProfessionalProfile[];

        if (user) {
          // Logged-in users can see all matching professionals.
          setProfessionals(data);
          setHasMore(false);
        } else {
          // Logged-out users see only the first 3.
          setProfessionals(data.slice(0, 3));
          setHasMore(data.length > 3);
        }
      } catch (error) {
        console.error(
          "Failed to fetch professionals:",
          error
        );

        setProfessionals([]);
        setHasMore(false);
        setLoadError(
          `Unable to load ${profession.name} professionals right now.`
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProfessionals();
  }, [user, authLoading, profession.name]);

  /*
   * ---------------------------------------------------------
   * STATS
   * ---------------------------------------------------------
   */
  const count = professionals.length;

  const cityCount = useMemo(
    () =>
      new Set(
        professionals
          .map((professional) =>
            professional.city?.trim().toLowerCase()
          )
          .filter(Boolean)
      ).size,
    [professionals]
  );

  /*
   * ---------------------------------------------------------
   * VIEW PROFESSIONAL PROFILE
   * ---------------------------------------------------------
   *
   * Logged out:
   *   AuthModal -> Google SSO -> /professional/{uid}
   *
   * Logged in:
   *   Directly open profile.
   */
  const handleViewProfile = useCallback(
    (uid: string) => {
      const profilePath = `/professional/${uid}`;

      if (!user) {
        setAuthRedirect(profilePath);
        setIsAuthModalOpen(true);
        return;
      }

      window.location.href = profilePath;
    },
    [user]
  );

  /*
   * ---------------------------------------------------------
   * VIEW MORE
   * ---------------------------------------------------------
   *
   * Logged out:
   *   Open Google SSO first.
   *
   * Logged in:
   *   Reload the current profession page.
   *   Because user is authenticated, the fetch above
   *   will load all matching professionals.
   */
  const handleViewMore = useCallback(() => {
    const professionPath = `/professionals/${profession.slug}`;

    if (!user) {
      setAuthRedirect(professionPath);
      setIsAuthModalOpen(true);
      return;
    }

    window.location.href = professionPath;
  }, [user, profession.slug]);

  return (
    <>
      {/* HERO */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="pt-10 sm:pt-16">
            <Link
              href="/hire-professional"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Find Professionals
            </Link>
          </div>

          <div className="flex min-h-[250px] flex-col gap-10 py-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5 sm:gap-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] sm:h-20 sm:w-20">
                <Icon
                  className="h-8 w-8 text-accent sm:h-10 sm:w-10"
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-accent sm:text-sm">
                  Hire a
                </p>

                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  {profession.name}
                </h1>

                <p className="mt-4 max-w-2xl text-base font-semibold text-accent sm:text-lg">
                  {profession.tagline}
                </p>
              </div>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6">
                <p className="text-3xl font-extrabold sm:text-4xl">
                  {loading ? "..." : count}
                </p>

                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/55 sm:text-xs">
                  Listed
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6">
                <p className="text-3xl font-extrabold sm:text-4xl">
                  Free
                </p>

                <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/55 sm:text-xs">
                  To Post
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-white/10 py-4 text-sm text-white/55">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>

            <ChevronRight className="h-4 w-4" />

            <Link
              href="/hire-professional"
              className="transition hover:text-white"
            >
              Find Professionals
            </Link>

            <ChevronRight className="h-4 w-4" />

            <span className="text-white">
              {profession.name}
            </span>
          </div>
        </div>
      </section>

      {/* ABOUT PROFESSION */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.25fr_1fr_1fr] lg:px-10 lg:py-20">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {profession.eyebrow}
            </p>

            <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-text sm:text-3xl">
              What is a {profession.name}?
            </h2>

            <p className="max-w-2xl text-base leading-8 text-secondary-text">
              {profession.description}
            </p>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Responsibilities
            </p>

            <h2 className="mb-8 text-2xl font-extrabold tracking-tight text-text sm:text-3xl">
              What they do
            </h2>

            <ul className="space-y-4">
              {profession.whatTheyDo.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-6 text-secondary-text"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Check
                      className="h-3.5 w-3.5"
                      strokeWidth={3}
                    />
                  </span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Where they work
            </p>

            <h2 className="mb-8 text-2xl font-extrabold tracking-tight text-text sm:text-3xl">
              Typical projects
            </h2>

            <ul className="space-y-4">
              {profession.typicalProjects.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-6 text-secondary-text"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Check
                      className="h-3.5 w-3.5"
                      strokeWidth={3}
                    />
                  </span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* KEY SKILLS */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
          <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Expertise
              </p>

              <h2 className="text-2xl font-bold tracking-tight text-text sm:text-3xl">
                Key skills
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {profession.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-text shadow-card"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-white/10 bg-navy text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
          {[
            [
              loading ? "..." : String(count),
              "Listed Professionals",
              Users,
            ],
            [
              loading ? "..." : String(count),
              "Verified Profiles",
              CheckCircle2,
            ],
            [
              loading ? "..." : String(cityCount),
              "Cities Covered",
              MapPin,
            ],
            ["₹0", "Free to Post", CircleDollarSign],
          ].map(([value, label, StatIcon]) => {
            const IconComponent = StatIcon as typeof Users;

            return (
              <div
                key={String(label)}
                className="flex flex-col items-center gap-3 px-3 py-9 text-center sm:flex-row sm:px-8 sm:py-10 sm:text-left"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <IconComponent className="h-5 w-5 text-accent" />
                </div>

                <div>
                  <p className="text-2xl font-extrabold sm:text-3xl">
                    {String(value)}
                  </p>

                  <p className="mt-1 text-xs text-white/55 sm:text-sm">
                    {String(label)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PROFESSIONAL DIRECTORY */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Directory
              </p>

              <h2 className="text-3xl font-extrabold tracking-tight text-text">
                {loading
                  ? `Loading ${profession.name}s...`
                  : `${count} ${profession.name}${
                      count === 1 ? "" : "s"
                    } on SOI`}
              </h2>
            </div>

            <Link
              href="/hire-professional"
              className="inline-flex items-center gap-2 text-sm font-bold text-accent transition hover:text-navy"
            >
              Filter in Directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loadError && (
            <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-10 text-center text-sm font-medium text-red-700">
              {loadError}
            </div>
          )}

          {!loading && !loadError && count === 0 && (
            <div className="rounded-3xl border border-border bg-white px-6 py-16 text-center shadow-card sm:px-10">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-accent/10">
                <Icon
                  className="h-10 w-10 text-accent"
                  strokeWidth={1.5}
                />
              </div>

              <h3 className="mt-7 text-xl font-bold text-text">
                No {profession.name}s listed yet
              </h3>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-secondary-text">
                Approved {profession.name} profiles will automatically
                appear here after they complete registration and are
                approved in Firestore.
              </p>

              <JoinAsProfessionalButton
                variant="primary"
                size="lg"
                className="mt-8 w-full justify-center sm:w-auto"
              />
            </div>
          )}

          {!loading && !loadError && count > 0 && (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {professionals.map((professional) => (
                  <ProfessionalCard
                    key={professional.uid}
                    professional={professional}
                    onViewProfile={() =>
                      handleViewProfile(professional.uid)
                    }
                  />
                ))}
              </div>

              {/* VIEW MORE */}
              {hasMore && (
                <div className="mt-12 text-center">
                  <button
                    type="button"
                    onClick={handleViewMore}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    View More Professionals
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* OTHER PROFESSIONS */}
      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="mb-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Explore
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-text">
              Browse Other Professions
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {OTHER_PROFESSIONS.filter(
              (item) =>
                item.href !==
                `/professionals/${profession.slug}`
            ).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group flex items-center justify-between rounded-2xl border border-border bg-background px-5 py-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white hover:shadow-card"
              >
                <span className="font-semibold text-text">
                  {item.name}
                </span>

                <ArrowRight className="h-4 w-4 text-secondary-text transition group-hover:translate-x-1 group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-b-4 border-accent bg-navy text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="h-px w-full bg-accent/60" />

          <div className="flex flex-col gap-8 py-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {profession.ctaTitle}
              </h2>

              <p className="mt-4 text-base leading-7 text-white/65">
                {profession.ctaText}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/hire-professional"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
              >
                Post a Requirement Free
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/hire-professional"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                Browse All Professionals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AUTH MODAL */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        redirectPath={authRedirect}
      />
    </>
  );
}