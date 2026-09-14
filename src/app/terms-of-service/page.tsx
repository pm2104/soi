import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { termsOfService } from "@/data/legal/legal-content";

export const metadata: Metadata = {
  title: "Terms & Conditions | Supervisors of India",
  description:
    "Read the Terms & Conditions governing use of the SUPERVISORS OF INDIA (SOI) Platform.",
};

export default function TermsOfServicePage() {
  return <LegalPage document={termsOfService} />;
}