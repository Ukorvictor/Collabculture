"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ProjectCard } from "@/components/project-card";
import { members } from "@/app/members/data";

const disciplines = ["ART", "MUSIC", "FILM", "DESIGN", "PHOTOGRAPHY", "FASHION", "WRITING", "MOTION"];

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="event-hero relative isolate min-h-[92vh] overflow-hidden border-b border-[#ff3b24]/25 bg-[#080808]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(255,55,36,0.16),transparent_23%),linear-gradient(135deg,rgba(0,0,0,0.12),rgba(0,0,0,0.82))]" />

        <div className="mx-auto grid min-h-[92vh] w-full max-w-[1500px] items-center gap-8 px-5 py-10 md:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            className="relative z-10 max-w-3xl"
          >
            <div className="mb-7 inline-flex items-center gap-3 border border-[#ff3b24]/50 bg-[#ff3b24]/10 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#ff4a34] md:text-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff3b24] shadow-[0_0_18px_#ff3b24]" />
              Featured event · Collab Culture
            </div>

            <div className="mb-3 flex items-end gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.42em] text-[#f0ede6]/60">Friday</p>
              <p className="text-5xl font-black leading-none text-[#ff3b24] md:text-7xl" style={{ fontFamily: "var(--font-display), sans-serif" }}>18</p>
              <p className="pb-1 text-sm font-bold uppercase tracking-[0.32em] text-[#f0ede6]">December 2026</p>
            </div>

            <h1 className="max-w-3xl text-[clamp(5.5rem,13vw,11rem)] leading-[0.72] text-[#f0ede6]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              <span className="block text-[#ff3b24]">1017</span>
              <span className="mt-5 block text-[0.38em] tracking-[0.12em]">Collection Release</span>
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-white/10 py-4">
              <p className="text-xl font-black uppercase tracking-[0.12em] text-[#f0ede6] md:text-2xl">3 PM — 7 PM</p>
              <span className="hidden h-5 w-px bg-white/20 md:block" />
              <p className="text-xs uppercase tracking-[0.28em] text-[#ff3b24]">Pop-up · Music · Culture · Garms</p>
            </div>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#f0ede6]/72 md:text-lg">
              Join <strong className="text-[#f0ede6]">BLACKSNOW</strong> for an exclusive pop-up celebrating the release of the 1017 Collection—born from individuality, culture and self-expression.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://bit.ly/Blacksnow1017"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-[#ff3b24] px-6 py-4 text-xs font-black uppercase tracking-[0.24em] text-black transition hover:-translate-y-1 hover:bg-[#ff5945]"
              >
                Register now <span aria-hidden="true">↗</span>
              </a>
              <a href="#1017-overview" className="inline-flex items-center border border-white/20 px-6 py-4 text-xs font-black uppercase tracking-[0.24em] text-[#f0ede6] transition hover:border-[#ff3b24] hover:text-[#ff3b24]">
                Explore the event
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="relative z-[1] mx-auto w-full max-w-[580px] lg:justify-self-end"
          >
            <div className="absolute -inset-4 rotate-3 border border-[#ff3b24]/35" />
            <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-black shadow-[0_30px_100px_rgba(0,0,0,0.65)]">
              <Image
                src="/events/Blacksnow pop up 1.jpeg"
                alt="BLACKSNOW 1017 Collection Release event poster"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 580px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent" />
            </div>
            <div className="absolute -bottom-5 -left-3 max-w-[230px] border border-[#ff3b24] bg-[#080808] px-4 py-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#ff3b24] shadow-[8px_8px_0_rgba(255,59,36,0.18)] md:-left-8">
              Limited pieces available
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 z-20 w-full overflow-hidden border-t border-[#ff3b24]/50 bg-[#ff3b24] py-2 text-black">
          <div className="marquee flex gap-8 whitespace-nowrap text-xs font-black uppercase tracking-[0.34em]">
            {Array.from({ length: 2 }).flatMap(() => ["1017 Collection", "Friday 18 December", "3 PM — 7 PM", "Art · Vibes · Garms", "BLACKSNOW"]).map((item, index) => (
              <span key={`${item}-${index}`}>{item} <span className="mx-3">✦</span></span>
            ))}
          </div>
        </div>
      </section>

      <section id="1017-overview" className="relative overflow-hidden border-b border-white/10 bg-[#f0ede6] text-[#090909]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.35em] text-[#d82b1d]">The 1017 Experience</p>
            <h2 className="mt-4 max-w-md text-5xl uppercase leading-[0.88] md:text-7xl" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              More than a clothing release.
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-[1fr_0.75fr]">
            <div>
              <p className="max-w-xl text-lg leading-8 text-black/70">
                Discover limited pieces, connect with creatives and immerse yourself in the world behind the designs. Preview the collection up close and become part of the next chapter of BLACKSNOW.
              </p>
              <p className="mt-6 text-2xl font-black uppercase tracking-[0.08em]">This ain&apos;t just clothing. It&apos;s art.</p>
            </div>
            <div className="grid content-start gap-3">
              {["Exclusive 1017 preview", "Limited pieces available", "Music, culture & creative energy", "Meet, connect & celebrate"].map((item) => (
                <div key={item} className="border-l-2 border-[#d82b1d] pl-4 py-1 text-xs font-bold uppercase tracking-[0.14em]">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#090909] py-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-4">
            <Image src="/events/BLack snow pop up2.jpeg" alt="BLACKSNOW artistic 1017 visual" width={92} height={92} className="h-[92px] w-[92px] object-cover" />
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#ff3b24]">Ticket information</p>
              <p className="mt-2 max-w-xl text-sm text-[#f0ede6]/70">Each person can get a maximum of two tickets.</p>
            </div>
          </div>
          <a href="https://bit.ly/Blacksnow1017" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 border border-[#ff3b24] px-5 py-3 text-xs font-black uppercase tracking-[0.22em] text-[#ff3b24] transition hover:bg-[#ff3b24] hover:text-black">
            Secure tickets <span>↗</span>
          </a>
        </div>
      </section>

      <section className="border-b border-white/10 bg-black/70 py-3 text-[#C8FF00]">
        <div className="marquee flex gap-6 whitespace-nowrap text-xs uppercase tracking-[0.45em]">
          {Array.from({ length: 2 }).flatMap(() => disciplines).map((item, index) => (
            <span key={`${item}-${index}`} className="opacity-90">{item} /</span>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-[#C8FF00]">What is CollabCulture?</p>
          <h2 className="text-3xl uppercase tracking-[0.18em] text-[#f0ede6] md:text-5xl" style={{ fontFamily: "var(--font-display), sans-serif" }}>A cultural operating system for the underground.</h2>
        </div>
        <div className="grid gap-6 text-[#f0ede6]/80 md:grid-cols-2">
          <p>Collab Culture is a living ecosystem built on urgency, experimentation, and real collaboration. It holds space for creatives and business innovators who want to grow beyond the ordinary and move into the next phase of their work.</p>
          <p>Think editorial energy, gallery atmosphere, and community-first design. We make room for bold partnerships, practical scale, and the kind of exchange that helps ideas become lasting impact.</p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-4 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#C8FF00]">Featured Collabs</p>
            <h2 className="text-3xl uppercase tracking-[0.18em] text-[#f0ede6] md:text-5xl" style={{ fontFamily: "var(--font-display), sans-serif" }}>Current calls to make.</h2>
          </div>
          <Link href="/collab-board" className="text-xs uppercase tracking-[0.35em] text-[#f0ede6]/80 hover:text-[#C8FF00]">View all</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <ProjectCard title="Midnight Radio" discipline="Film / Sound" blurb="A nocturnal audio-visual commission for live projection and site-specific soundscapes." accent="linear-gradient(135deg, #1d1d1d 0%, #7b5cff 45%, #C8FF00 100%)" />
          <ProjectCard title="Future Archive" discipline="Design / Fashion" blurb="A tactile zine series exploring identity, memory, and handmade print culture." accent="linear-gradient(135deg, #0f0f0f 0%, #153c25 45%, #C8FF00 100%)" />
          <ProjectCard title="Static Bloom" discipline="Photography / Motion" blurb="A visual essay on urban light, textures, and motion captured after dark." accent="linear-gradient(135deg, #0b0b0b 0%, #2d2d2d 45%, #C8FF00 100%)" />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-8">
        <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5 shadow-[0_14px_44px_rgba(0,0,0,0.28)] backdrop-blur-xl">
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#C8FF00]">Member spotlight</p>
          <div className="mt-5 flex w-full overflow-hidden">
            <div className="marquee-track flex min-w-max gap-3">
              {[...members, ...members].map((member, index) => {
                const spotlightLabel =
                  member.name === "Victor Ukor" ? "Music Executive & AI Innovator" :
                  member.name === "Mayowa Komolafe" ? "Creative Strategist & Founder" :
                  member.name === "David Muzan" ? "Property Investment Strategist" :
                  member.name === "Ilerioluwa Bamidele" ? "Digital Artist & Founder" :
                  member.name === "Olumide Oyewunmi" ? "Creative Director & Founder" : member.alias ?? "Creative";

                return (
                  <article key={`${member.name}-${index}`} className="group flex h-[260px] w-[220px] flex-col items-center justify-start rounded-[18px] border border-[#2a2a2a] bg-[linear-gradient(145deg,rgba(16,16,16,0.95),rgba(10,10,10,0.92))] p-4 text-center shadow-[0_10px_30px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8FF00]/35">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-[#C8FF00]/30 bg-black/40">
                      <Image src={member.image} alt={member.name} width={64} height={64} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex h-[62px] flex-col justify-start">
                      <h3 className="text-[16px] font-semibold uppercase tracking-[0.12em] text-[#f0ede6]">{member.name}</h3>
                      {member.alias ? <p className="mt-1 text-[13px] font-medium text-[#f0ede6]/70">({member.alias})</p> : null}
                    </div>
                    <div className="mt-4 flex h-[44px] items-start justify-center">
                      <p className="text-[11px] font-medium uppercase leading-4 tracking-[0.22em] text-[#f0ede6]/60">{spotlightLabel}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
