import type { SVGProps } from "react";

import { STUDIO } from "@/data/studio";
import { cn } from "@/lib/utils";

// Frame the lettering inside the supplied JPEG without its wide black margins.
export const BloodrootWordmark = ({
  className,
  ...props
}: SVGProps<SVGSVGElement>) => (
  <svg
    aria-label={STUDIO.name}
    className={cn("mix-blend-screen", className)}
    role="img"
    viewBox="352 241 576 144"
    {...props}
  >
    <image height="592" href="/bloodroot-logo.jpg" width="1280" />
  </svg>
);
