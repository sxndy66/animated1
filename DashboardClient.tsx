import type { Metadata } from "next";
import { ScannerClient } from "@/components/scanner/ScannerClient";

export const metadata: Metadata = { title: "Scanner" };

export default function Page() {
  return <ScannerClient />;
}
