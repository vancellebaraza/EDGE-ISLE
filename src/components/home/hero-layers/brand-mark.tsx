import Image from "next/image";

/** Layer 2: the large Edge Isle mark, faint, anchored to the right so the headline stays clear. */
export function BrandMark() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <Image
        src="/brand/edge-isle-mark-reversed.svg"
        alt=""
        width={800}
        height={800}
        unoptimized
        className="absolute top-1/2 -right-[12%] h-auto w-[78vmin] max-w-none -translate-y-1/2 opacity-[0.10] md:right-[2%] md:w-[84vmin]"
      />
    </div>
  );
}
