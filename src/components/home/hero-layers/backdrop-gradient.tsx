/**
 * Layer 1 (furthest): the opaque base. Near-black to charcoal with soft light pools.
 * It fades away when the hero video is playing (the section gets data-video="on"), so the video
 * shows through the lighter layers above it. Brand graphics only: no photos, no grey boxes.
 */
export function BackdropGradient() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 transition-opacity duration-700 ease-(--ease-out) group-data-[video=on]/hero:opacity-0"
      style={{
        background:
          "radial-gradient(70rem 36rem at 80% 10%, rgb(255 255 255 / 0.09), transparent 65%), radial-gradient(50rem 30rem at 0% 100%, rgb(241 90 34 / 0.12), transparent 70%), linear-gradient(160deg, #060607 0%, #131416 50%, #26272a 100%)",
      }}
    />
  );
}
