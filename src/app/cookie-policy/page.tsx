import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { cookiePolicy } from "@/data/legal/legal-content";

export const metadata: Metadata = {
  title: "Cookie Policy | Supervisors of India",
  description:
    "Learn how SUPERVISORS OF INDIA (SOI) uses cookies and similar technologies.",
};

export default function CookiePolicyPage() {
  return <LegalPage document={cookiePolicy} />;
}