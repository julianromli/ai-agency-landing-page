import type { ReactNode } from "react"
import { ArrowUpRight, BarChart3, Palette, Play, Shield, Zap } from "lucide-react"
import { motion } from "motion/react"

import { BlurText } from "@/components/blur-text"
import { HlsVideo } from "@/components/hls-video"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
]

const partners = ["Stripe", "Vercel", "Linear", "Notion", "Figma"]

const featureRows = [
  {
    title: "Designed to convert. Built to perform.",
    description:
      "Every pixel is intentional. Our AI studies what works across thousands of top sites—then builds yours to outperform them all.",
    cta: "Learn more",
    image: "/images/feature-convert.svg",
    alt: "Animated performance dashboard preview",
  },
  {
    title: "It gets smarter. Automatically.",
    description:
      "Your site evolves on its own. AI monitors every click, scroll, and conversion—then optimizes in real time. No manual updates. Ever.",
    cta: "See how it works",
    image: "/images/feature-optimize.svg",
    alt: "Animated optimization engine preview",
    reverse: true,
  },
]

const differenceCards = [
  {
    icon: Zap,
    title: "Days, Not Months",
    description: "Concept to launch at a pace that redefines fast.",
  },
  {
    icon: Palette,
    title: "Obsessively Crafted",
    description: "Every detail considered. Every element refined.",
  },
  {
    icon: BarChart3,
    title: "Built to Convert",
    description: "Layouts informed by data. Decisions backed by performance.",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description: "Enterprise-grade protection comes standard.",
  },
]

const stats = [
  { value: "200+", label: "Sites launched" },
  { value: "98%", label: "Client satisfaction" },
  { value: "3.2x", label: "More conversions" },
  { value: "5 days", label: "Average delivery" },
]

const testimonials = [
  {
    quote:
      "A complete rebuild in five days. It looked better than agencies that quoted us twelve weeks and six figures.",
    name: "Sarah Chen",
    role: "CEO, Luminary",
  },
  {
    quote:
      "Conversions up 4x within the first month. The site feels cinematic, but it moves like a performance machine.",
    name: "Marcus Webb",
    role: "Head of Growth, Arcline",
  },
  {
    quote:
      "They didn't just design our site. They clarified our brand, sharpened our story, and shipped it with unusual precision.",
    name: "Elena Voss",
    role: "Brand Director, Helix",
  },
]

function SectionBadge({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <span className={cn("section-badge", className)}>{children}</span>
}

function SectionHeading({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <h2 className={cn("section-heading", className)}>{children}</h2>
}

function App() {
  return (
    <div className="overflow-visible bg-black text-foreground">
      <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
          <a
            href="#home"
            className="liquid-glass-strong flex size-12 items-center justify-center rounded-full"
            aria-label="Studio home"
          >
            <img src="/images/logo-mark.svg" alt="Studio logo" className="size-12 rounded-full" />
          </a>
          <div className="liquid-glass hidden max-w-[calc(100%-4rem)] items-center gap-1 rounded-full px-2 py-2 md:flex">
            <nav className="flex items-center gap-1">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-foreground/90 transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Button asChild variant="solid" size="sm">
              <a href="#pricing">
                Get Started
                <ArrowUpRight />
              </a>
            </Button>
          </div>
          <Button asChild variant="solid" size="sm" className="md:hidden">
            <a href="#pricing">
              Get Started
              <ArrowUpRight />
            </a>
          </Button>
        </div>
      </header>

      <main className="overflow-visible bg-black">
        <section
          id="home"
          className="relative flex h-[1000px] overflow-visible bg-black px-6 pb-12 pt-[150px] md:px-10 lg:px-16"
        >
          <div className="absolute inset-0 z-0 overflow-hidden">
            <video
              className="absolute left-0 top-[20%] h-auto w-full object-contain"
              autoPlay
              loop
              muted
              playsInline
              poster="/images/hero_bg.jpeg"
            >
              <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4" />
            </video>
            <div className="absolute inset-0 bg-black/5" />
            <div className="absolute bottom-0 left-0 right-0 z-[1] h-[300px] bg-gradient-to-b from-transparent to-black" />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center text-center">
            <SectionBadge className="gap-3 px-2 py-2">
              <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-black">
                New
              </span>
              <span>Introducing AI-powered web design.</span>
            </SectionBadge>

            <BlurText
              text="The Website Your Brand Deserves"
              className="mt-8 max-w-5xl font-heading text-6xl italic leading-[0.8] tracking-[-4px] text-foreground md:text-7xl lg:text-[5.5rem]"
            />

            <motion.p
              initial={{ opacity: 0, filter: "blur(10px)", y: 24 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.7, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="body-copy mt-8 max-w-2xl text-balance"
            >
              Stunning design. Blazing performance. Built by AI, refined by experts. This is web
              design, wildly reimagined.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, filter: "blur(10px)", y: 24 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <Button asChild variant="glass-strong" size="lg">
                <a href="#pricing">
                  Get Started
                  <ArrowUpRight />
                </a>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <a href="#work">
                  <Play className="fill-current" />
                  Watch the Film
                </a>
              </Button>
            </motion.div>
          </div>
        </section>

        <section className="relative z-10 bg-black px-6 pb-28 md:px-10 lg:px-16">
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <SectionBadge>Trusted by the teams behind</SectionBadge>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {partners.map((partner) => (
                <span key={partner} className="font-heading text-2xl italic text-white md:text-3xl">
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section
          id="process"
          className="relative isolate min-h-[700px] overflow-hidden px-6 py-32 md:px-16 lg:px-24"
        >
          <div className="absolute inset-0 z-0">
            <HlsVideo src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8" />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-x-0 top-0 h-[200px] bg-gradient-to-b from-black to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[200px] bg-gradient-to-t from-black to-transparent" />
          </div>
          <div className="relative z-10 mx-auto flex min-h-[500px] max-w-4xl flex-col items-center justify-center text-center">
            <SectionBadge>How It Works</SectionBadge>
            <SectionHeading className="mt-5 max-w-4xl">You dream it. We ship it.</SectionHeading>
            <p className="body-copy mt-6 max-w-2xl text-balance">
              Share your vision. Our AI handles the rest, wireframes, design, code, launch. All in
              days, not quarters.
            </p>
            <Button asChild variant="glass-strong" size="lg" className="mt-10">
              <a href="#pricing">
                Get Started
                <ArrowUpRight />
              </a>
            </Button>
          </div>
        </section>

        <section id="services" className="px-6 py-24 md:px-16 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <SectionBadge>Capabilities</SectionBadge>
            <SectionHeading className="mt-5 max-w-3xl">
              Pro features. Zero complexity.
            </SectionHeading>

            <div className="mt-16 space-y-10">
              {featureRows.map((feature) => (
                <div
                  key={feature.title}
                  className={cn(
                    "grid items-center gap-8 rounded-[2rem] border border-white/10 bg-white/[0.02] p-6 shadow-glow lg:grid-cols-2 lg:p-10",
                    feature.reverse &&
                      "lg:[&>*:first-child]:col-start-2 lg:[&>*:last-child]:col-start-1 lg:[&>*:last-child]:row-start-1"
                  )}
                >
                  <div>
                    <h3 className="font-heading text-3xl italic leading-[0.95] text-white md:text-4xl">
                      {feature.title}
                    </h3>
                    <p className="body-copy mt-5 max-w-xl">{feature.description}</p>
                    <Button asChild variant="glass-strong" className="mt-8">
                      <a href="#pricing">
                        {feature.cta}
                        <ArrowUpRight />
                      </a>
                    </Button>
                  </div>

                  <div className="liquid-glass relative overflow-hidden rounded-2xl p-3">
                    <div className="absolute inset-0 bg-glass-orb opacity-70" />
                    <img
                      src={feature.image}
                      alt={feature.alt}
                      className="relative h-[320px] w-full rounded-[1.15rem] object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="px-6 py-24 md:px-16 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <SectionBadge>Why Us</SectionBadge>
            <SectionHeading className="mt-5 max-w-3xl">The difference is everything.</SectionHeading>
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {differenceCards.map((card) => (
                <div key={card.title} className="liquid-glass rounded-2xl p-6">
                  <div className="liquid-glass-strong flex size-10 items-center justify-center rounded-full">
                    <card.icon className="size-4 text-white" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg italic text-white">{card.title}</h3>
                  <p className="body-copy mt-3">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden px-6 py-24 md:px-16 lg:px-24">
          <div className="absolute inset-0 z-0">
            <HlsVideo
              src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
              style={{ filter: "saturate(0)" }}
            />
            <div className="absolute inset-0 bg-black/55" />
            <div className="absolute inset-x-0 top-0 h-[200px] bg-gradient-to-b from-black to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[200px] bg-gradient-to-t from-black to-transparent" />
          </div>
          <div className="relative z-10 mx-auto max-w-6xl">
            <div className="liquid-glass rounded-3xl p-12 md:p-16">
              <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-heading text-4xl italic text-white md:text-5xl lg:text-6xl">
                      {stat.value}
                    </div>
                    <p className="body-copy mt-3">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-24 md:px-16 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <SectionBadge>What They Say</SectionBadge>
            <SectionHeading className="mt-5 max-w-3xl">
              Don&apos;t take our word for it.
            </SectionHeading>
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article key={testimonial.name} className="liquid-glass rounded-2xl p-8">
                  <p className="font-body text-sm font-light italic text-white/80">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="mt-8">
                    <p className="font-body text-sm font-medium text-white">{testimonial.name}</p>
                    <p className="font-body text-xs font-light text-white/50">{testimonial.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="pricing"
          className="relative isolate overflow-hidden px-6 pb-10 pt-24 md:px-16 lg:px-24"
        >
          <div className="absolute inset-0 z-0">
            <HlsVideo src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8" />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-x-0 top-0 h-[200px] bg-gradient-to-b from-black to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[200px] bg-gradient-to-t from-black to-transparent" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[720px] max-w-5xl flex-col items-center justify-center text-center">
            <SectionHeading className="max-w-4xl text-5xl md:text-6xl lg:text-7xl">
              Your next website starts here.
            </SectionHeading>
            <p className="body-copy mt-6 max-w-2xl text-balance">
              Book a free strategy call. See what AI-powered design can do.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button asChild variant="glass-strong" size="lg">
                <a href="mailto:hello@studio.com">
                  Book a Call
                  <ArrowUpRight />
                </a>
              </Button>
              <Button asChild variant="solid" size="lg">
                <a href="#pricing">View Pricing</a>
              </Button>
            </div>

            <footer className="mt-32 w-full border-t border-white/10 pt-8">
              <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                <p className="font-body text-xs font-light text-white/40">© 2026 Studio</p>
                <div className="flex items-center gap-6">
                  {["Privacy", "Terms", "Contact"].map((item) => (
                    <a
                      key={item}
                      href={item === "Contact" ? "mailto:hello@studio.com" : "#"}
                      className="font-body text-xs font-light text-white/40 transition hover:text-white/70"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
