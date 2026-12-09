import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { GOLF_SERVICE } from "@/lib/constants";

export const metadata: Metadata = {
  title: GOLF_SERVICE.title,
  description:
    "Golf tournaments and sports events by Edge Isle: a 7-phase framework, tournament formats, sponsor visibility and a golf portfolio. 25+ golf events in five years.",
};

export default function GolfTournamentsPage() {
  return <ServicePage service={GOLF_SERVICE} />;
}
