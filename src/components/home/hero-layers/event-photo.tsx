import { AtmosphereImage, ATMOSPHERE } from "@/components/atmosphere-image";

/**
 * Photo layer, above the backdrop and below the brand graphics. Temporary AI-generated image.
 * The only image on the site with `priority` (it is the LCP element). Fades out with the video.
 */
export function EventPhoto() {
  return (
    <div className="absolute inset-0 opacity-70 transition-opacity duration-700 ease-(--ease-out) group-data-[video=on]/hero:opacity-0">
      <AtmosphereImage image={ATMOSPHERE.eventStage} priority />
    </div>
  );
}
