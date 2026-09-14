import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/data/legal/legal-content";

export const metadata: Metadata = {
  title: "Privacy Policy | Supervisors of India",
  description:
    "Read the Privacy Policy of SUPERVISORS OF INDIA (SOI), including how personal information is collected, used, stored, and protected.",
};

export default function PrivacyPolicyPage() {
  return <LegalPage document={privacyPolicy} />;
}