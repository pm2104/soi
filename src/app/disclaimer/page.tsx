import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { disclaimer } from "@/data/legal/legal-content";

export const metadata: Metadata = {
  title: "Disclaimer | Supervisors of India",
  description:
    "Read the SOI Disclaimer regarding the Platform, professionals, user-generated information, and SOI's role as an intermediary.",
};

export default function DisclaimerPage() {
  return <LegalPage document={disclaimer} />;
}