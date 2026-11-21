import type { Metadata } from "next";
import { BookingWizard } from "@/components/forms/BookingWizard";

export const metadata: Metadata = {
  title: "Get Your Price | How Much?",
  description:
    "Enter your address and How Much? Air & Home sizes an AC and furnace for your home, then shows Good, Better, and Best pricing up front. Call Andy direct at (562) 612-8961.",
};

export default function BookingPage() {
  return <BookingWizard />;
}
