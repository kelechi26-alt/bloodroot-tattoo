import { ExternalLink } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import type { Artist } from "@/data/artists";

interface NewClientFormProps {
  readonly artist: Artist;
  readonly compact?: boolean;
}

export const NewClientForm = ({
  artist,
  compact = false,
}: NewClientFormProps) =>
  artist.bookingFormUrl === undefined ? null : (
    <a
      aria-label={`New client form for ${artist.name}`}
      className={buttonVariants(
        compact
          ? { variant: "outline" }
          : { radius: "pill", size: "lg", variant: "secondary" }
      )}
      href={artist.bookingFormUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span>New client form</span>
      <ExternalLink data-icon="inline-end" />
    </a>
  );
