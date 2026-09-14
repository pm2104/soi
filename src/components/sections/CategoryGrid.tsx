"use client";

import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";
import CategoryCard from "@/components/cards/CategoryCard";
import SectionHeading from "@/components/ui/SectionHeading";

const PROFESSION_ROUTES: Record<string, string> = {
  "site supervisor": "/professionals/site-supervisor",
  "civil engineer": "/professionals/civil-engineer",
  architect: "/professionals/architect",
  "interior designer": "/professionals/interior-designer",
  contractor: "/professionals/contractor",
  "project manager": "/professionals/project-manager",
  "quantity surveyor": "/professionals/quantity-surveyor",
  "mep engineer": "/professionals/mep-engineer",
  consultant: "/professionals/consultant",
  "3d visualizer": "/professionals/3d-visualizer",
};

export default function CategoryGrid() {
  return (
    <section id="categories" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Find Professionals by Category"
          subtitle="Browse through our comprehensive network of verified construction experts across India"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {CATEGORIES.map((category, index) => {
            const categoryName = category.name.trim().toLowerCase();
            const route = PROFESSION_ROUTES[categoryName];

            const card = (
              <CategoryCard
                name={category.name}
                icon={category.icon}
                description={category.description}
                index={index}
              />
            );

            // Profession has a dedicated page
            if (route) {
              return (
                <Link
                  key={category.name}
                  href={route}
                  className="block h-full"
                >
                  {card}
                </Link>
              );
            }

            // No dedicated page yet
            return (
              <div key={category.name} className="h-full">
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}