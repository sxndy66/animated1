import type { Metadata } from "next";
import { NotificationsClient } from "@/components/notifications/NotificationsClient";

export const metadata: Metadata = { title: "AU Alerts" };

export default function Page() {
  return <NotificationsClient />;
}
