import type { Metadata } from "next";
import "@/components/ops/ops.css";

export const metadata: Metadata = {
  title: "Rossi Operations Console",
  description: "Back-office operator console (sample/demo).",
  robots: { index: false, follow: false },
};

// Thin wrapper: loads the ops stylesheet for both the login screen and the
// authenticated console. Auth/redirect + shell live in (console)/layout.tsx.
export default function OpsRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
