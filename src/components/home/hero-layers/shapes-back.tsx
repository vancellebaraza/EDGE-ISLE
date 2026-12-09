/**
 * Layer 3: large brand shapes behind the headline. Orange ring and disc, and black slabs.
 * Pure CSS so they cost nothing and scale at any width. All decorative.
 */
export function ShapesBack() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* Big orange ring, top right */}
      <div className="absolute -top-[18%] -right-[10%] size-[58vmin] rounded-full border-[3px] border-brand/70 md:-right-[4%] md:size-[66vmin]" />
      {/* Solid orange disc, lower right */}
      <div className="absolute right-[8%] bottom-[22%] size-[14vmin] rounded-full bg-brand md:right-[14%] md:size-[16vmin]" />
      {/* Black slabs, skewed */}
      <div className="absolute top-[34%] -right-[8%] h-[16vmin] w-[70vmin] -skew-x-[24deg] bg-black/80" />
      <div className="absolute bottom-[10%] left-[44%] hidden h-[9vmin] w-[38vmin] -skew-x-[24deg] bg-brand/90 md:block" />
    </div>
  );
}
