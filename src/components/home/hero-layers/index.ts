import { BackdropGradient } from "./backdrop-gradient";
import { BrandMark } from "./brand-mark";
import { EventPhoto } from "./event-photo";
import { ShapesBack } from "./shapes-back";
import { ShapesFront } from "./shapes-front";
import type { HeroLayerDef } from "./types";

/** Back to front. The headline layer sits between the "back" and "front" groups (see hero.tsx). */
export const HERO_LAYERS: readonly HeroLayerDef[] = [
  { id: "backdrop", speed: 40, placement: "back", Layer: BackdropGradient },
  { id: "photo", speed: 40, placement: "back", Layer: EventPhoto },
  { id: "mark", speed: 30, placement: "back", Layer: BrandMark },
  { id: "shapes-back", speed: 20, placement: "back", Layer: ShapesBack },
  { id: "shapes-front", speed: 4, placement: "front", Layer: ShapesFront },
];

/** The headline block travels slowly: it is the middle layer. */
export const HEADLINE_SPEED = 8;
