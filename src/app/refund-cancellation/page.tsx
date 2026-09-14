import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { refundCancellation } from "@/data/legal/legal-content";

export const metadata: Metadata = {
  title: "Refund & Cancellation | Supervisors of India",
  description:
    "Read the Refund & Cancellation Policy applicable to paid services offered by SUPERVISORS OF INDIA (SOI).",
};

export default function RefundCancellationPage() {
  return <LegalPage document={refundCancellation} />;
}