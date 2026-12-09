import type { Metadata } from "next";
import { NotFoundContent } from "@/components/not-found-content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

// Inside (site) the layout already provides the skip link, header, <main> and footer.
export default function SiteNotFound() {
  return <NotFoundContent />;
}
