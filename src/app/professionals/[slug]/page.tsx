import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProfessionalTypePage from "@/components/sections/ProfessionalTypePage";
import { PROFESSIONS, PROFESSION_BY_SLUG } from "@/data/professions";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROFESSIONS.map((profession) => ({
    slug: profession.slug,
  }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const profession = PROFESSION_BY_SLUG[slug];

  if (!profession) {
    return {
      title: "Professional Not Found | Supervisors of India",
    };
  }

  return {
    title: `${profession.name} | Find Professionals | Supervisors of India`,
    description: `Find and hire ${profession.name}s across India through Supervisors of India. Post your requirement free and connect with verified construction professionals.`,
  };
}

export default async function ProfessionPage({ params }: PageProps) {
  const { slug } = await params;
  const profession = PROFESSION_BY_SLUG[slug];

  if (!profession) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-text">
      <Navbar />
      <main>
        <ProfessionalTypePage profession={profession} />
      </main>
      <Footer />
    </div>
  );
}
