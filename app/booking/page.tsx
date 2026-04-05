import Link from "next/link";
import { CalendarCheck, ExternalLink, Shield, Star, Clock } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";

const highlights = [
  {
    icon: CalendarCheck,
    title: "Easy Scheduling",
    description: "Pick your preferred date and time with just a few clicks.",
  },
  {
    icon: Clock,
    title: "Flexible Hours",
    description: "Courts available from early morning to late evening, every day.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Your booking is handled safely through our trusted platform.",
  },
  {
    icon: Star,
    title: "Instant Confirmation",
    description: "Receive immediate confirmation once your reservation is placed.",
  },
];

export default function BookingPage() {
  return (
    <>
      {/* Hero Header */}
      <div className="bg-foreground pt-32 pb-20 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4">
            Reserve Your Court
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tight leading-tight">
            Ready to Play?
          </h1>
          <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-xl mx-auto">
            We&apos;re glad you&apos;re here. Securing your padel session is quick,
            easy, and just one step away.
          </p>
        </div>
      </div>

      {/* Welcome Message */}
      <Section>
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground uppercase tracking-tight mb-6">
            Welcome to the Court
          </h2>
          <p className="text-muted text-lg leading-relaxed mb-4">
            Whether you&apos;re a seasoned competitor or stepping onto the court for
            the first time, we&apos;re excited to have you with us. Every match
            starts with a great reservation — and we&apos;ve made that part effortless.
          </p>
          <p className="text-muted text-lg leading-relaxed">
            Our booking system is powered by{" "}
            <span className="text-foreground font-semibold">Courtside</span> — a
            dedicated platform built for sports facility reservations. Click the
            button below to choose your court, pick your schedule, and get on the
            court in no time.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 max-w-5xl mx-auto">
          {highlights.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-background border border-border rounded-xl p-6 text-center"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-foreground font-semibold mb-2">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        {/* CTA Block */}
        <div className="bg-foreground rounded-2xl px-8 py-14 text-center max-w-2xl mx-auto">
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Powered by Courtside
          </p>
          <h3 className="text-3xl font-bold text-white uppercase tracking-tight mb-4">
            Book Your Session Now
          </h3>
          <p className="text-white/60 mb-8 leading-relaxed">
            You&apos;ll be redirected to{" "}
            <span className="text-white font-medium">Courtside</span>, our official
            booking partner. Select your court, time slot, and confirm your
            reservation — all in one place.
          </p>
          <a
            href="https://courtside.id/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="primary" size="lg" className="gap-2">
              Go to Courtside
              <ExternalLink className="w-4 h-4" />
            </Button>
          </a>
          <p className="mt-5 text-white/30 text-xs">
            courtside.id &mdash; Official booking platform
          </p>
        </div>
      </Section>
    </>
  );
}
