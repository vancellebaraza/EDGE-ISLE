/** Layer in front of the headline (nearest, barely moves): small accents at the edges only. */
export function ShapesFront() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute top-[26%] right-[6%] size-5 rotate-45 bg-brand md:size-7" />
      <div className="absolute right-[26%] bottom-[30%] hidden size-3 rounded-full bg-white/80 md:block" />
      <div className="absolute bottom-[34%] left-[3%] h-24 w-px bg-white/30 md:h-40" />
    </div>
  );
}
