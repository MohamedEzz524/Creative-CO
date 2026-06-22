import type { Metadata } from "next";
import HowWeWorkBody from "./Body";

export const metadata: Metadata = { title: "How We Work" };

export default function HowWeWorkPage() {
  return <HowWeWorkBody />;
}
