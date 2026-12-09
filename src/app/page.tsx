import Image from "next/image";
import { BRAND } from "@/lib/constants";

// M0 placeholder, replaced by the Home skeleton in the page-skeleton step.
export default function Placeholder() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-5 text-center">
      <Image
        src="/brand/edge-isle-logo.svg"
        alt="Edge Isle"
        width={280}
        height={120}
        priority
        unoptimized
      />
      <h1>One team. From first idea to final photo. HOTRELOAD</h1>
      <p className="eyebrow">{BRAND.tagline}</p>
    </main>
  );
}
