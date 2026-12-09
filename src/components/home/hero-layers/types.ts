import type { ComponentType } from "react";

/**
 * One parallax layer of the homepage hero. Each layer lives in its own file and is registered in
 * `index.ts`. To replace a layer with a photo, swap its `Layer` for a component that renders a
 * full-bleed <Image> (same props, same `speed`); nothing else changes.
 */
export interface HeroLayerDef {
  id: string;
  /** How far the layer travels down, as % of the hero height, over the scroll through the hero.
   *  Bigger = further away. The layer is oversized upward by the same amount, so no edge shows. */
  speed: number;
  /** Behind the headline, or in front of it. */
  placement: "back" | "front";
  Layer: ComponentType;
}
