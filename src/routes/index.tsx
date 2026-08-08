import { createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/Reveal";
import { PhoneFrame } from "@/components/PhoneFrame";
import logoSrc from "@/assets/aql-logo.png";
import s1Src from "@/assets/shots/real-01.jpg";
import s3Src from "@/assets/shots/real-02.jpg";
import s4Src from "@/assets/shots/real-03.jpg";
import s5Src from "@/assets/shots/real-04.jpg";
import s6Src from "@/assets/shots/real-05.jpg";
import s7Src from "@/assets/shots/real-06.jpg";
import s8Src from "@/assets/shots/real-07.jpg";
import s9Src from "@/assets/shots/real-08.jpg";
import s10Src from "@/assets/shots/real-09.jpg";
import s11Src from "@/assets/shots/real-10.jpg";
import s13Src from "@/assets/shots/real-12.jpg";
import s14Src from "@/assets/shots/real-13.jpg";
import s15Src from "@/assets/shots/real-14.jpg";
import s17Src from "@/assets/shots/real-16.jpg";
import s12Src from "@/assets/shots/real-11.jpg";
import s16Src from "@/assets/shots/real-15.jpg";
import s18Src from "@/assets/shots/real-17.jpg";
import s19Src from "@/assets/shots/real-01.jpg";
import s20Src from "@/assets/shots/real-02.jpg";
import s23Src from "@/assets/shots/real-03.jpg";
import s24Src from "@/assets/shots/real-04.jpg";
import sAccountSrc from "@/assets/shots/real-account.jpg";
import sSubsSrc from "@/assets/shots/real-subs.png";

const logo = { url: logoSrc };
const s1 = { url: s1Src };
const s3 = { url: s3Src };
const s4 = { url: s4Src };
const s5 = { url: s5Src };
const s6 = { url: s6Src };
const s7 = { url: s7Src };
const s8 = { url: s8Src };
const s9 = { url: s9Src };
const s10 = { url: s10Src };
const s11 = { url: s11Src };
const s13 = { url: s13Src };
const s14 = { url: s14Src };
const s15 = { url: s15Src };
const s17 = { url: s17Src };
const s12 = { url: s12Src };
const s16 = { url: s16Src };
const s18 = { url: s18Src };
const s19 = { url: s19Src };
const s20 = { url: s20Src };
const s23 = { url: s23Src };
const s24 = { url: s24Src };
const sAccount = { url: sAccountSrc };
const sSubs = { url: sSubsSrc };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Aql — 3,000+ AI Tools in One App" },
      {
        name: "description",
        content:
          "AI Aql brings 3,000+ AI tools across 25 categories into one fast, elegant app. Browse, compare, favorite and launch the best AI in seconds.",
      },
      { property: "og:title", content: "AI Aql — 3,000+ AI Tools in One App" },
      {
        property: "og:description",
        content:
          "One app, every AI tool. Chat, writing, images, video, audio, code and more — organized, searchable and always up to date.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const featureShots = [s7, s8, s16, s5, s9, s19, s13, s14, s20, s18, s10, s11, s23, s24, s4, s6, s15, s17];

const stats = [
  { value: "3,000+", label: "AI tools", sub: "أداة ذكاء اصطناعي" },
  { value: "25", label: "Categories", sub: "قسم متخصص" },
  { value: "24/7", label: "Updates", sub: "تحديث مستمر" },
  { value: "1", label: "App", sub: "تطبيق واحد يكفيك" },
];

const features = [
  {
    kicker: "01 — Discover",
    title: "Every AI tool, one home screen",
    body: "Chat, writing, images, video, audio, code, translation and more. Open the app and the whole AI world is already organized for you.",
    ar: "كل أدوات الذكاء الاصطناعي في شاشة واحدة",
    shot: s8,
  },
  {
    kicker: "02 — Categories",
    title: "25 curated categories",
    body: "No endless scrolling. Pick a category and get only the tools that actually matter for that job — ranked and described in plain words.",
    ar: "٢٥ قسمًا منظمًا بعناية",
    shot: s5,
  },
  {
    kicker: "03 — Tool cards",
    title: "Know a tool before you open it",
    body: "Each card shows the logo, what the tool does and a one-tap launch. Compare Midjourney, DALL·E and Leonardo side by side in seconds.",
    ar: "اعرف الأداة قبل أن تفتحها",
    shot: s19,
  },
  {
    kicker: "04 — Always current",
    title: "The newest models, the day they land",
    body: "Sora, Claude, DeepSeek, Grok, Kimi, Qwen, ElevenLabs — new tools are added continuously so you are never using last year's AI.",
    ar: "أحدث النماذج أولًا بأول",
    shot: s24,
  },
  {
    kicker: "05 — Your space",
    title: "Favorites, subscriptions and profile",
    body: "Save the tools you love, track what you are subscribed to, and keep your personal AI stack in one tidy place.",
    ar: "مفضلتك واشتراكاتك في مكان واحد",
    shot: sAccount,
  },
];

const marquee = [s7, s5, s19, s9, s13, s24, s10, s23, s12, s14, s20, s11, sSubs, s3, s1];

function Landing() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden px-5 pt-10 pb-24 sm:px-8 lg:pt-16">
        <div className="flow-bg" aria-hidden />
        <div className="grain" aria-hidden />

        <div className="relative mx-auto max-w-6xl">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo.url} alt="AI Aql logo" className="h-11 w-11 rounded-full ring-1 ring-gold/40" />
              <span className="text-lg font-semibold tracking-tight">
                <span className="text-gold-gradient">AI</span> عقل
              </span>
            </div>
            <a
              href="#buy"
              className="rounded-full border border-gold/40 bg-gold/10 px-5 py-2 text-sm font-medium text-gold transition hover:bg-gold hover:text-primary-foreground"
            >
              Get the app
            </a>
          </nav>

          <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  3,000+ AI tools · 25 categories
                </p>
              </Reveal>

              <Reveal delay={90}>
                <h1 className="mt-7 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                  The entire AI world
                  <br />
                  <span className="text-gold-gradient">in one app.</span>
                </h1>
              </Reveal>

              <Reveal delay={170}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  AI Aql collects the best artificial intelligence tools on earth — chat, writing,
                  images, video, voice, code — and organizes them so you can find the right one in
                  seconds instead of hours.
                </p>
              </Reveal>

              <Reveal delay={240}>
                <p dir="rtl" className="mt-4 max-w-xl text-left text-base text-gold-soft/80">
                  أكبر مجمع لأدوات الذكاء الاصطناعي — منظم، سريع، ومحدث باستمرار.
                </p>
              </Reveal>

              <Reveal delay={310}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#buy"
                    className="rounded-full bg-gold px-8 py-4 text-base font-semibold text-primary-foreground shadow-[0_18px_50px_-18px_var(--gold)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_60px_-18px_var(--gold)]"
                  >
                    Buy the app
                  </a>
                  <a
                    href="#tour"
                    className="rounded-full border border-border px-8 py-4 text-base font-medium text-foreground/90 transition hover:border-gold/50 hover:text-gold"
                  >
                    See it in action
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200}>
              <div className="relative mx-auto max-w-sm float-soft">
                <div
                  aria-hidden
                  className="absolute -inset-10 rounded-full bg-[conic-gradient(from_0deg,var(--flow-1),var(--flow-2),var(--flow-3),var(--flow-4),var(--flow-1))] opacity-30 blur-3xl"
                />
                <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-black p-10">
                  <img
                    src={logo.url}
                    alt="AI Aql logo animation"
                    className="block w-full"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Stats */}
          <Reveal delay={120}>
            <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border/60 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-background/80 px-6 py-8 text-center">
                  <div className="text-3xl font-bold text-gold-gradient sm:text-4xl">{stat.value}</div>
                  <div className="mt-2 text-sm font-medium">{stat.label}</div>
                  <div dir="rtl" className="text-xs text-muted-foreground">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Marquee */}
      <section id="tour" className="relative overflow-hidden border-y border-border py-14">
        <div className="flow-bg opacity-20" aria-hidden />
        <div className="relative">
          <div className="marquee-track gap-6">
            {[...marquee, ...marquee].map((shot, i) => (
              <img
                key={i}
                src={shot.url}
                alt="AI Aql app screen"
                loading="lazy"
                className="h-[420px] w-auto rounded-2xl border border-gold/20 object-cover shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              Built to make AI <span className="text-gold-gradient">simple</span>.
            </h2>
          </Reveal>

          <div className="mt-20 space-y-28">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                <Reveal>
                  <p className="text-xs uppercase tracking-[0.32em] text-gold">{feature.kicker}</p>
                  <h3 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
                    {feature.title}
                  </h3>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
                    {feature.body}
                  </p>
                  <p dir="rtl" className="mt-3 text-left text-base text-gold-soft/75">
                    {feature.ar}
                  </p>
                </Reveal>
                <Reveal delay={120}>
                  <PhoneFrame src={feature.shot.url} alt={feature.title} className="mx-auto max-w-[300px]" />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="relative overflow-hidden px-5 py-24 sm:px-8">
        <div className="flow-bg opacity-25" aria-hidden />
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">
              Every screen, <span className="text-gold-gradient">crafted</span>.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
              A dark, gold-lit interface designed to stay out of the way and let the tools shine.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {featureShots.map((shot, i) => (
              <Reveal key={i} delay={(i % 6) * 60}>
                <img
                  src={shot.url}
                  alt="AI Aql screenshot"
                  loading="lazy"
                  className="w-full rounded-2xl border border-border transition duration-500 hover:-translate-y-1.5 hover:border-gold/50"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Buy */}
      <section id="buy" className="relative overflow-hidden px-5 py-28 sm:px-8">
        <div className="flow-bg" aria-hidden />
        <div className="relative mx-auto max-w-4xl surface-card rounded-[2.5rem] px-8 py-16 text-center sm:px-14">
          <img src={logo.url} alt="AI Aql logo" className="mx-auto h-20 w-20 rounded-full ring-1 ring-gold/40" />
          <h2 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">
            Own <span className="text-gold-gradient">AI Aql</span> today
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            A complete, ready-to-publish AI tools app — full source, 3,000+ curated tools, 25
            categories and a premium black-and-gold design system.
          </p>
          <p dir="rtl" className="mx-auto mt-3 max-w-xl text-base text-gold-soft/80">
            تطبيق كامل جاهز للنشر مع كل الأدوات والتصميم.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:sales@aiaql.app?subject=I%20want%20to%20buy%20AI%20Aql"
              className="rounded-full bg-gold px-10 py-4 text-base font-semibold text-primary-foreground shadow-[0_18px_50px_-18px_var(--gold)] transition hover:-translate-y-0.5"
            >
              Buy now
            </a>
            <a
              href="mailto:sales@aiaql.app?subject=AI%20Aql%20demo%20request"
              className="rounded-full border border-gold/40 px-10 py-4 text-base font-medium text-gold transition hover:bg-gold/10"
            >
              Request a demo
            </a>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
            <span>Full source code</span>
            <span>Lifetime updates</span>
            <span>Arabic + English</span>
            <span>Ready to publish</span>
          </div>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-10 text-center text-sm text-muted-foreground sm:px-8">
        © {new Date().getFullYear()} AI Aql — عقل AI. All rights reserved.
      </footer>
    </main>
  );
}
