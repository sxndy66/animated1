import type { Metadata } from "next";
import { ArrearsClient } from "@/components/arrears/ArrearsClient";

export const metadata: Metadata = { title: "Arrears" };

export default function Page() {
  return <ArrearsClient />;
}
