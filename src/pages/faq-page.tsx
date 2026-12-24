import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { STUDIO } from "@/data/studio";

const QUESTIONS = [
  {
    answer: [
      "Yes! Every artist at BloodRoot keeps their books open year-round. You can send a request anytime.",
      "Each artist manages their own calendar and schedules directly with clients. Choose your artist, then follow the booking instructions on their profile to share your idea. Available dates vary by artist. Your artist will let you know their next openings and how to confirm your appointment.",
    ],
    question: "Are all artists’ books open, and how do I book a tattoo?",
  },
  {
    answer: [
      "We’re open by appointment only, except during special tattoo flash events.",
    ],
    question: "Do you take walk-ins?",
  },
  {
    answer: ["No. All deposits are nonrefundable."],
    question: "Are deposits refundable?",
  },
  {
    answer: [
      "No. Everyone entering the studio must be 18 or older, including guests.",
    ],
    question: "Can I bring someone under 18?",
  },
  {
    answer: [
      "In the days before your appointment, drink plenty of water and moisturize the area daily with a gentle, fragrance-free lotion. Get a good night’s sleep and eat a full meal before you come in. On the day of your session, wash the area and leave it free of lotion or oils.",
    ],
    question: "How should I prepare for my tattoo appointment?",
  },
  {
    answer: [
      "We recommend bringing a drink and a few snacks for breaks, especially if you’re booked for a longer session. We have a water dispenser at the studio, so feel free to bring a refillable bottle.",
    ],
    question: "What should I bring to my appointment?",
  },
  {
    answer: [
      "Wear something comfortable that gives your artist easy access to the area. For example, shorts work well for a thigh tattoo, and a tank top works well for an upper arm tattoo. Choose clothes you don’t mind getting ink on.",
    ],
    question: "What should I wear to my appointment?",
  },
];

export const FaqPage = () => (
  <section className="mx-auto max-w-3xl px-5 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24">
    <title>{`FAQ | ${STUDIO.name}`}</title>
    <p className="text-xs font-medium tracking-widest text-primary uppercase">
      Booking &amp; studio policies
    </p>
    <h1 className="mt-3 mb-10 font-heading text-4xl font-medium tracking-tight text-balance sm:text-5xl">
      Frequently Asked Questions
    </h1>
    <div className="divide-y divide-border border-y border-border">
      {QUESTIONS.map(({ question, answer }, index) => (
        <details className="group" key={question} open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-base font-medium hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-lg [&::-webkit-details-marker]:hidden">
            {question}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-primary group-open:rotate-180"
            />
          </summary>
          <div className="flex flex-col gap-3 pb-6 leading-relaxed text-muted-foreground sm:pr-10">
            {answer.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
    <Button
      className="mt-8"
      nativeButton={false}
      radius="pill"
      render={<Link to="/#artists-section" />}
      size="lg"
    >
      Meet the Artists
      <ArrowRight data-icon="inline-end" />
    </Button>
  </section>
);
