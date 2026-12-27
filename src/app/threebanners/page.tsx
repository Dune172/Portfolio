import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Three Banners",
  description:
    "Playtest Three Banners, an arena battler with MMO combat, in your browser.",
  alternates: { canonical: "/threebanners" },
  // A playtest for people who were given the link, not part of the portfolio yet.
  robots: { index: false, follow: false },
};

const CONTROLS = [
  ["Move forward and back", "W and S"],
  ["Jump, and jump again in the air with some builds", "Space"],
  ["Dash, on the ground or in the air", "Shift"],
  ["Look around", "Hold left mouse"],
  ["Turn", "A and D, or hold right mouse"],
  ["Strafe", "Q and E"],
  ["Zoom", "Mouse wheel"],
  ["Choose a target", "Click a hero, or Tab for the next enemy"],
  ["Auto attack, on or off", "1, or right click an enemy to start"],
  ["Skills", "Number keys, from 2. Point at one to read it"],
  ["Fusion power", "The number after your last skill"],
  ["Break free of control", "C"],
  ["Menu", "Esc"],
];

export default function ThreeBannersPage() {
  return (
    <>
      <section className="bg-charcoal grain overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-500">
            Playtest
          </p>
          <h1 className="mt-4 text-3xl font-semibold text-stone-50 sm:text-4xl">
            Three Banners
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-400">
            An arena battler for two or three teams of three, with the combat of
            an MMO. Combine two sources of power, pick your skills, then cast,
            kick, dash and blink through short rounds against bots.
          </p>
          {/* A plain link: the game is a page of its own, outside the site's router. */}
          <a
            href="/threebanners/play/index.html"
            className="mt-8 inline-flex items-center justify-center bg-stone-50 px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors duration-200 hover:bg-cobalt hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-50"
          >
            Play in your browser
          </a>
          <p className="mt-4 text-sm text-stone-400">
            Needs a computer with a mouse and keyboard. The first load is about
            15 MB.
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Controls</h2>
            <dl className="mt-6 divide-y divide-border">
              {CONTROLS.map(([what, key]) => (
                <div key={what} className="flex justify-between gap-6 py-2.5 text-[15px]">
                  <dt className="text-ink-light">{what}</dt>
                  <dd className="shrink-0 font-semibold text-ink">{key}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-ink">Your feedback</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-light">
              A short survey follows each match. The game asks once whether it
              may send your matches and answers in, and you can change that in
              its settings. It never sends your name.
            </p>
            <h2 className="mt-10 text-2xl font-semibold text-ink">If it stutters</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-light">
              Choose Low under Graphics in the game&rsquo;s settings, and make
              sure hardware acceleration is on in your browser. Progress is
              kept in this browser only.
            </p>
            <h2 className="mt-10 text-2xl font-semibold text-ink">Credits</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-light">
              Art adapted from free packs by Kay Lousberg (KayKit) and
              Quaternius. Lettering: Philosopher, under the{" "}
              <a href="/threebanners/font-license.txt" className="underline">
                SIL Open Font License
              </a>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
