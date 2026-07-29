import type { ComponentType } from "react";
import Link from "next/link";
import {
    ArrowRight,
    BadgeCheck,
    CalendarClock,
    Check,
    ChevronRight,
    CreditCard,
    HeartHandshake,
    House,
    LayoutGrid,
    LogIn,
    MessageSquareQuote,
    Sparkles,
    UserRoundPlus,
    Users,
    WandSparkles,
    Zap,
} from "lucide-react";

import { FaqAccordion } from "@/components/landing/faq-accordion";
import { HeroVisual } from "@/components/landing/hero-visual";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LandingPricing } from "@/components/landing/landing-pricing";

const featurePills = ["CRM", "Bookings", "Invoicing", "Analytics", "Website"] as const;

const industryCards = [
    {
        title: "Coaching",
        description: "Lead capture, follow-up, and transformation-focused client journeys.",
        icon: WandSparkles,
        accent: "from-sky-500/18 via-blue-500/10 to-cyan-500/16 dark:from-sky-500/20 dark:via-blue-500/10 dark:to-cyan-500/18",
        visual: "orbit",
    },
    {
        title: "Clinics",
        description: "Appointments, reminders, and secure customer context in one place.",
        icon: HeartHandshake,
        accent: "from-emerald-500/18 via-teal-500/10 to-cyan-500/14 dark:from-emerald-500/20 dark:via-teal-500/10 dark:to-cyan-500/18",
        visual: "pulse",
    },
    {
        title: "Salons",
        description: "Bookings, service menus, and repeat visits with smoother operations.",
        icon: BadgeCheck,
        accent: "from-fuchsia-500/18 via-violet-500/10 to-indigo-500/14 dark:from-fuchsia-500/20 dark:via-violet-500/10 dark:to-indigo-500/18",
        visual: "bars",
    },
    {
        title: "Agencies",
        description: "Pipeline visibility, delivery notes, and quick project handoffs.",
        icon: Users,
        accent: "from-orange-500/18 via-amber-500/10 to-yellow-500/14 dark:from-orange-500/20 dark:via-amber-500/10 dark:to-yellow-500/18",
        visual: "nodes",
    },
    {
        title: "Real Estate",
        description: "Lead movement, viewings, and deal tracking with a cleaner workspace.",
        icon: House,
        accent: "from-cyan-500/18 via-sky-500/10 to-indigo-500/14 dark:from-cyan-500/20 dark:via-sky-500/10 dark:to-indigo-500/18",
        visual: "map",
    },
    {
        title: "Studios",
        description: "Multi-service scheduling and client experience inside one system.",
        icon: CalendarClock,
        accent: "from-blue-500/18 via-violet-500/10 to-fuchsia-500/14 dark:from-blue-500/20 dark:via-violet-500/10 dark:to-fuchsia-500/18",
        visual: "timeline",
    },
] as const;

const featureCards = [
    {
        title: "Unified dashboard",
        description: "Bring revenue, bookings, tasks, and clients into one calm command center.",
        icon: LayoutGrid,
    },
    {
        title: "Premium CRM",
        description: "Track leads, notes, and timelines without moving data between tools.",
        icon: Users,
    },
    {
        title: "Payments & invoices",
        description: "Send clean invoices, track status, and keep the payment flow visible.",
        icon: CreditCard,
    },
    {
        title: "Automation",
        description: "Use smart reminders, workflows, and structured follow-up to stay ahead.",
        icon: Zap,
    },
] as const;

const testimonials = [
    "Startify makes the product feel premium without making the workflow heavy.",
    "The layout gives us room to scale modules without losing clarity.",
    "It reads like a real SaaS, not a template wrapped in marketing copy.",
] as const;

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
    return (
        <div className="mx-auto max-w-3xl text-center space-y-3">
            <div className="inline-flex items-center rounded-full border border-primary/25 bg-white/80 px-3.5 py-1 text-xs font-semibold shadow-xs backdrop-blur dark:border-white/15 dark:bg-slate-900/80">
                <AnimatedShinyText className="inline-flex items-center text-primary font-bold">
                    {eyebrow}
                </AnimatedShinyText>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-balance text-foreground md:text-4xl">{title}</h2>
            <p className="text-base leading-7 text-muted-foreground md:text-lg">{description}</p>
        </div>
    );
}

type IndustryVisual = (typeof industryCards)[number]["visual"];

function IndustryCard({ title, description, icon: Icon, accent, visual }: { title: string; description: string; icon: ComponentType<{ className?: string }>; accent: string; visual: IndustryVisual }) {
    return (
        <Card className={cn("group relative overflow-hidden border border-border/70 bg-gradient-to-br from-white/90 via-background to-blue-50/30 dark:from-slate-900/90 dark:via-slate-950/90 dark:to-slate-900/80 shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:border-primary/50 hover:shadow-[0_20px_50px_-15px_rgba(59,130,246,0.3)] dark:border-white/10 dark:hover:border-sky-500/50", accent)}>
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_45%)]" />
            <CardContent className="relative flex h-full flex-col gap-5 p-6">
                <div className="flex items-start justify-between gap-3">
                    <div className="rounded-2xl border border-border/80 bg-white/90 p-3 shadow-xs backdrop-blur transition-transform duration-300 group-hover:scale-110 dark:border-white/10 dark:bg-slate-900/90">
                        <Icon className="h-5 w-5 text-primary dark:text-sky-400" />
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-primary" />
                </div>
                <div className="space-y-2">
                    <h3 className="text-lg font-bold tracking-tight text-foreground">{title}</h3>
                    <p className="text-sm leading-6 text-muted-foreground">{description}</p>
                </div>
                <IndustryVisual visual={visual} />
            </CardContent>
        </Card>
    );
}

function IndustryVisual({ visual }: { visual: IndustryVisual }) {
    const baseClassName = "mt-auto h-16 w-full text-primary/80 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02]";

    if (visual === "bars") {
        return (
            <div className={baseClassName}>
                <svg viewBox="0 0 240 64" fill="none" className="h-full w-full">
                    <rect x="28" y="34" width="22" height="16" rx="11" fill="currentColor" fillOpacity="0.16" />
                    <rect x="68" y="22" width="22" height="28" rx="11" fill="currentColor" fillOpacity="0.28" />
                    <rect x="108" y="12" width="22" height="38" rx="11" fill="currentColor" fillOpacity="0.42" />
                    <rect x="148" y="26" width="22" height="24" rx="11" fill="currentColor" fillOpacity="0.24" />
                    <rect x="188" y="18" width="22" height="32" rx="11" fill="currentColor" fillOpacity="0.34" />
                </svg>
            </div>
        );
    }

    if (visual === "nodes") {
        return (
            <div className={baseClassName}>
                <svg viewBox="0 0 240 64" fill="none" className="h-full w-full">
                    <path d="M24 38C52 18 84 18 108 31C133 44 160 46 214 22" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="24" cy="38" r="7" fill="currentColor" fillOpacity="0.2" />
                    <circle cx="86" cy="22" r="7" fill="currentColor" fillOpacity="0.28" />
                    <circle cx="128" cy="34" r="7" fill="currentColor" fillOpacity="0.36" />
                    <circle cx="214" cy="22" r="7" fill="currentColor" fillOpacity="0.48" />
                </svg>
            </div>
        );
    }

    if (visual === "map") {
        return (
            <div className={baseClassName}>
                <svg viewBox="0 0 240 64" fill="none" className="h-full w-full">
                    <path d="M20 42C48 17 78 17 102 29C126 41 147 46 176 30C197 18 212 16 220 18" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M188 24C188 18.4772 192.477 14 198 14C203.523 14 208 18.4772 208 24C208 31.4 198 43 198 43C198 43 188 31.4 188 24Z" fill="currentColor" fillOpacity="0.18" />
                    <circle cx="198" cy="24" r="4" fill="currentColor" fillOpacity="0.5" />
                </svg>
            </div>
        );
    }

    if (visual === "timeline") {
        return (
            <div className={baseClassName}>
                <svg viewBox="0 0 240 64" fill="none" className="h-full w-full">
                    <path d="M24 35H216" stroke="currentColor" strokeOpacity="0.18" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="56" cy="35" r="8" fill="currentColor" fillOpacity="0.18" />
                    <circle cx="118" cy="35" r="8" fill="currentColor" fillOpacity="0.3" />
                    <circle cx="180" cy="35" r="8" fill="currentColor" fillOpacity="0.44" />
                    <path d="M56 35V20" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
                    <path d="M118 35V24" stroke="currentColor" strokeOpacity="0.38" strokeWidth="2" strokeLinecap="round" />
                    <path d="M180 35V16" stroke="currentColor" strokeOpacity="0.54" strokeWidth="2" strokeLinecap="round" />
                </svg>
            </div>
        );
    }

    if (visual === "pulse") {
        return (
            <div className={baseClassName}>
                <svg viewBox="0 0 240 64" fill="none" className="h-full w-full">
                    <path d="M20 36C38 36 42 18 56 18C70 18 73 46 90 46C107 46 111 25 126 25C141 25 147 36 160 36C173 36 179 20 198 20C212 20 218 28 224 28" stroke="currentColor" strokeOpacity="0.22" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="56" cy="18" r="4" fill="currentColor" fillOpacity="0.2" />
                    <circle cx="90" cy="46" r="4" fill="currentColor" fillOpacity="0.32" />
                    <circle cx="126" cy="25" r="4" fill="currentColor" fillOpacity="0.42" />
                    <circle cx="160" cy="36" r="4" fill="currentColor" fillOpacity="0.34" />
                    <circle cx="198" cy="20" r="4" fill="currentColor" fillOpacity="0.48" />
                </svg>
            </div>
        );
    }

    return (
        <div className={baseClassName}>
            <svg viewBox="0 0 240 64" fill="none" className="h-full w-full">
                <path d="M8 44C34 18 52 18 72 32C94 48 112 49 136 28C159 8 178 8 232 34" stroke="currentColor" strokeOpacity="0.14" strokeWidth="2" />
                <path d="M8 44C34 18 52 18 72 32C94 48 112 49 136 28C159 8 178 8 232 34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-primary/85" />
            </svg>
        </div>
    );
}

type StatCardData = {
    label: string;
    value: string;
    description: string;
    icon: ComponentType<{ className?: string }>;
    gradient: string;
    iconBg: string;
    iconColor: string;
    valueCss: string;
    glow: string;
    borderHover: string;
};

function StatCard({ label, value, description, icon: Icon, gradient, iconBg, iconColor, valueCss, glow, borderHover }: StatCardData) {
    return (
        <div
            className={cn(
                "group relative flex flex-col gap-5 overflow-hidden rounded-[1.5rem] border border-white/60 p-6 backdrop-blur-xl transition-all duration-500",
                "bg-gradient-to-br", gradient,
                "shadow-md hover:-translate-y-2 hover:shadow-2xl",
                borderHover,
                "dark:border-white/8"
            )}
        >
            {/* Radial glow on hover */}
            <div className={cn("pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100", glow)} />

            {/* Icon orb */}
            <div className={cn("relative flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg ring-1 ring-inset ring-white/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3", iconBg)}>
                <Icon className={cn("h-6 w-6", iconColor)} />
            </div>

            {/* Label */}
            <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-muted-foreground">{label}</p>

            {/* Value */}
            <p className={cn("text-2xl font-black tracking-tight leading-none", valueCss)}>{value}</p>

            {/* Description */}
            <p className="text-sm leading-6 text-muted-foreground">{description}</p>

            {/* Bottom shimmer line on hover */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-transparent via-current to-transparent opacity-60 transition-all duration-500 group-hover:w-full" />
        </div>
    );
}

export function LandingPage() {
    return (
        <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_34%),linear-gradient(to_bottom,rgba(248,250,252,0.98),rgba(241,245,249,0.88))] pt-28 dark:bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.16),transparent_34%),linear-gradient(to_bottom,rgba(2,6,23,0.98),rgba(15,23,42,0.96))] sm:pt-32 lg:pt-36">
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.2),transparent_45%)] blur-3xl" />

            <LandingNavbar />

            <section className="mx-auto grid max-w-7xl gap-14 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-8 lg:pb-16 lg:pt-12">
                <div className="max-w-2xl space-y-8">
                    {/* Hero Shiny Badge */}
                    <div className="inline-flex items-center rounded-full border border-blue-500/25 bg-white/80 px-4 py-1.5 text-xs font-semibold shadow-sm backdrop-blur dark:border-blue-400/25 dark:bg-slate-900/80">
                        <Sparkles className="mr-2 h-3.5 w-3.5 text-blue-500 shrink-0 dark:text-sky-400" />
                        <AnimatedShinyText >
                            All-in-One Platform
                        </AnimatedShinyText>
                    </div>

                    <div className="space-y-5">
                        <h1 className="text-5xl font-black tracking-tight text-balance text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
                            <span className="bg-linear-to-r from-blue-600 via-sky-500 to-cyan-400 bg-clip-text text-transparent">Startify</span> helps you run your business.
                        </h1>
                        <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
                            Bring your <span className="font-semibold text-slate-950 dark:text-white">website</span>, <span className="font-semibold text-blue-600 dark:text-sky-400">CRM</span>, <span className="font-semibold text-cyan-600 dark:text-cyan-400">bookings</span>, <span className="font-semibold text-sky-600 dark:text-blue-400">invoicing</span>, and <span className="font-semibold text-slate-950 dark:text-white">analytics</span> into one premium platform.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {featurePills.map((pill) => (
                            <div key={pill} className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-xs backdrop-blur transition-transform duration-200 hover:scale-105 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                                <BadgeCheck className="h-4 w-4 text-blue-500 dark:text-sky-400" />
                                {pill}
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Link href="#features" className={cn(buttonVariants({ size: "lg" }), "rounded-full shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300")}>
                            Get started free
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                        <Link href="#preview" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full shadow-xs hover:scale-[1.02] transition-all duration-300")}>
                            See live preview
                        </Link>
                    </div>

                    <p className="text-sm text-slate-500 dark:text-slate-400">Trusted by growing businesses across coaching, services, and local commerce.</p>
                </div>

                <HeroVisual />
            </section>

            <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {([
                        {
                            label: "Fast Setup",
                            value: "Launch in days",
                            description: "Ship the foundation without heavy implementation overhead.",
                            icon: LayoutGrid,
                            gradient: "from-blue-50/90 via-white/95 to-sky-50/70 dark:from-blue-950/60 dark:via-slate-900/90 dark:to-blue-950/40",
                            iconBg: "bg-gradient-to-br from-blue-500 to-sky-400",
                            iconColor: "text-white",
                            valueCss: "bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent",
                            glow: "bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.2),transparent_65%)]",
                            borderHover: "hover:border-blue-400/60 dark:hover:border-blue-500/50",
                        },
                        {
                            label: "Revenue",
                            value: "Track cash flow",
                            description: "See what is paid, pending, and overdue in one glance.",
                            icon: BadgeCheck,
                            gradient: "from-emerald-50/90 via-white/95 to-teal-50/70 dark:from-emerald-950/60 dark:via-slate-900/90 dark:to-emerald-950/40",
                            iconBg: "bg-gradient-to-br from-emerald-500 to-teal-400",
                            iconColor: "text-white",
                            valueCss: "bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent",
                            glow: "bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_65%)]",
                            borderHover: "hover:border-emerald-400/60 dark:hover:border-emerald-500/50",
                        },
                        {
                            label: "Customers",
                            value: "Manage every lead",
                            description: "Keep every relationship and follow-up connected.",
                            icon: Users,
                            gradient: "from-violet-50/90 via-white/95 to-purple-50/70 dark:from-violet-950/60 dark:via-slate-900/90 dark:to-violet-950/40",
                            iconBg: "bg-gradient-to-br from-violet-500 to-purple-400",
                            iconColor: "text-white",
                            valueCss: "bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent",
                            glow: "bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.18),transparent_65%)]",
                            borderHover: "hover:border-violet-400/60 dark:hover:border-violet-500/50",
                        },
                        {
                            label: "Automation",
                            value: "Reduce manual work",
                            description: "Use structured workflows to move faster with less drag.",
                            icon: Sparkles,
                            gradient: "from-amber-50/90 via-white/95 to-orange-50/70 dark:from-amber-950/60 dark:via-slate-900/90 dark:to-amber-950/40",
                            iconBg: "bg-gradient-to-br from-amber-500 to-orange-400",
                            iconColor: "text-white",
                            valueCss: "bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent",
                            glow: "bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.18),transparent_65%)]",
                            borderHover: "hover:border-amber-400/60 dark:hover:border-amber-500/50",
                        },
                    ] as StatCardData[]).map((item) => (
                        <StatCard key={item.label} {...item} />
                    ))}
                </div>
            </section>

            <section id="industries" className="mx-auto max-w-7xl px-4 py-20 scroll-mt-36 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Built for real businesses"
                    title="The industries section should feel like a product, not a checklist."
                    description="Each card uses a distinct visual accent, subtle SVG motion, and hover transitions so the grid feels premium and tactile on every screen size."
                />

                <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {industryCards.map((card) => (
                        <IndustryCard key={card.title} {...card} />
                    ))}
                </div>
            </section>

            <section id="features" className="mx-auto max-w-7xl px-4 py-20 scroll-mt-36 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Feature set"
                    title="Modern SaaS primitives, arranged for clarity."
                    description="These sections can grow into dashboard modules later without rethinking the base system."
                />

                <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {featureCards.map((feature) => {
                        const Icon = feature.icon;
                        return (
                            <Card key={feature.title} className="group border border-border/70 bg-gradient-to-br from-white/90 via-background to-blue-50/20 dark:from-slate-900/90 dark:via-slate-950/90 dark:to-slate-900/80 shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:border-primary/50 hover:shadow-[0_20px_50px_-15px_rgba(59,130,246,0.25)] dark:border-white/10 dark:hover:border-sky-500/50">
                                <CardHeader>
                                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-primary/15 bg-linear-to-br from-blue-500/15 to-cyan-500/15 text-primary transition-transform duration-300 group-hover:scale-110 dark:border-sky-500/20 dark:text-sky-400">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-foreground">{feature.title}</CardTitle>
                                    <CardDescription className="text-sm leading-6 text-muted-foreground">{feature.description}</CardDescription>
                                </CardHeader>
                            </Card>
                        );
                    })}
                </div>
            </section>

            {/* Pricing Section */}
            <LandingPricing />

            {/* Shipped Preview Section with Dual Light/Dark Gradient & Shiny Badge */}
            <section id="preview" className="mx-auto max-w-7xl px-4 py-20 scroll-mt-36 sm:px-6 lg:px-8">
                <Card className="group overflow-hidden border border-border/80 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white shadow-[0_30px_100px_-30px_rgba(15,23,42,0.6)] dark:border-white/15 transition-all duration-500 hover:border-cyan-500/50 hover:shadow-[0_35px_120px_-30px_rgba(59,130,246,0.35)]">
                    <CardContent className="grid gap-8 p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-12">
                        {/* Left Side Info */}
                        <div className="space-y-6 flex flex-col justify-between">
                            <div className="space-y-5">
                                {/* Shiny Badge for Shipped Preview */}
                                <div className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold backdrop-blur-xs">
                                    <AnimatedShinyText className="inline-flex items-center text-cyan-400 font-bold">
                                        Shipped preview
                                    </AnimatedShinyText>
                                </div>
                                <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl lg:text-5xl leading-tight">
                                    Premium dashboards should feel calm, fast, and trustworthy.
                                </h2>
                                <p className="max-w-xl text-base leading-7 text-slate-300">
                                    The hero preview is framed inside a Safari mockup, while the rest of the section stays lightweight enough to work on smaller screens.
                                </p>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2.5 pt-4">
                                {["Server Components", "Motion", "Responsive", "Accessible"].map((item) => (
                                    <span key={item} className="rounded-full border border-slate-700/80 bg-slate-800/90 px-4 py-1.5 text-xs font-medium text-slate-200 transition-all duration-200 hover:border-cyan-400/40 hover:bg-slate-700">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Right Side Testimonials Grid */}
                        <div className="grid gap-4 sm:grid-cols-2 items-start">
                            {testimonials.map((quote, idx) => (
                                <Card
                                    key={quote}
                                    className={cn(
                                        "group/quote border-slate-700/60 bg-slate-900/90 shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10",
                                        idx === 2 ? "sm:col-span-2" : ""
                                    )}
                                >
                                    <CardContent className="p-6 space-y-4">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400 ring-1 ring-cyan-500/30 transition-transform duration-300 group-hover/quote:scale-110">
                                            <MessageSquareQuote className="h-4.5 w-4.5" />
                                        </div>
                                        <p className="text-sm leading-7 text-slate-200 font-medium">{quote}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </section>


            {/* FAQ Section */}
            <FaqAccordion />


            <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
                <Card className="group overflow-hidden border border-border/70 bg-gradient-to-br from-white/90 via-background to-blue-50/30 dark:from-slate-900/90 dark:via-slate-950/90 dark:to-slate-900/80 shadow-xl backdrop-blur-xl dark:border-white/10 transition-all duration-300 hover:border-primary/50">
                    <CardContent className="flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
                        <div className="max-w-2xl space-y-3">
                            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold dark:border-white/15 dark:bg-slate-900/80">
                                <AnimatedShinyText className="inline-flex items-center text-primary font-bold">
                                    Launch-ready
                                </AnimatedShinyText>
                            </div>
                            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">Build the front office and back office together.</h2>
                            <p className="text-muted-foreground md:text-lg">The same system can power the public website, the internal dashboard, and the customer experience without fragmenting the product model.</p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <Link href="/sign-up" className={cn(buttonVariants({ size: "lg" }), "rounded-full shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300")}>
                                <UserRoundPlus className="mr-2 h-4 w-4" />
                                Create account
                            </Link>
                            <Link href="/sign-in" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full hover:scale-[1.02] transition-all duration-300")}>
                                <LogIn className="mr-2 h-4 w-4" />
                                Sign in
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </section>

            <LandingFooter />
            
        </main>
    );
}