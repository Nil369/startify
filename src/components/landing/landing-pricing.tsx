import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BadgeCheck, Check, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/landing/landing-page";

export function LandingPricing() {
    return (
        <section id="pricing" className="mx-auto max-w-7xl scroll-mt-36 px-4 py-20 sm:px-6 lg:px-8">
            <SectionHeading
                eyebrow="Simple pricing"
                title="One platform, transparent price."
                description="No hidden fees, no locked modules. Pick the plan that fits where your business is today and upgrade any time."
            />

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
                {/* Starter */}
                <Card className="group relative flex flex-col overflow-hidden border border-border/70 bg-gradient-to-br from-white/90 via-background to-blue-50/20 shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:border-primary/40 hover:shadow-[0_24px_60px_-20px_rgba(59,130,246,0.22)] dark:border-white/10 dark:from-slate-900/90 dark:via-slate-950/90 dark:to-slate-900/80 dark:hover:border-sky-500/40">
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.09),transparent_55%)]" />
                    <CardHeader className="relative space-y-4 p-8">
                        <div className="space-y-1">
                            <CardTitle className="text-lg font-bold text-foreground">Starter</CardTitle>
                            <CardDescription className="text-sm text-muted-foreground">Perfect for solo operators getting off the ground.</CardDescription>
                        </div>
                        <div className="flex items-end gap-1">
                            <span className="text-5xl font-black tracking-tight text-foreground">Free</span>
                        </div>
                    </CardHeader>
                    <CardContent className="relative flex flex-1 flex-col gap-6 px-8 pb-8">
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            {[
                                "1 workspace",
                                "Up to 50 contacts",
                                "Basic CRM",
                                "2 booking pages",
                                "Community support",
                            ].map((f) => (
                                <li key={f} className="flex items-center gap-3">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-sky-500/15 dark:text-sky-400">
                                        <Check className="h-3 w-3" />
                                    </span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto">
                            <Link href="/sign-up" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full rounded-full hover:scale-[1.01] transition-all duration-200")}>
                                Get started free
                            </Link>
                        </div>
                    </CardContent>
                </Card>

                {/* Pro – Most Popular */}
                <Card className="group relative flex flex-col overflow-hidden border-2 border-primary/60 bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-500 text-white shadow-[0_20px_60px_-15px_rgba(59,130,246,0.55)] transition-all duration-300 hover:-translate-y-3 hover:scale-[1.02] hover:shadow-[0_35px_80px_-15px_rgba(59,130,246,0.65)] dark:border-sky-400/60">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_50%)]" />
                    {/* Popular badge */}
                    <div className="absolute right-5 top-5 z-10">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-wider text-white backdrop-blur-sm ring-1 ring-white/30">
                            <Sparkles className="h-3 w-3" />
                            Most Popular
                        </span>
                    </div>
                    <CardHeader className="relative space-y-4 p-8">
                        <div className="space-y-1">
                            <CardTitle className="text-lg font-bold text-white">Pro</CardTitle>
                            <CardDescription className="text-sm text-blue-100">For growing businesses ready to scale fast.</CardDescription>
                        </div>
                        <div className="flex items-end gap-1">
                            <span className="text-5xl font-black tracking-tight text-white">₹2,499</span>
                            <span className="mb-2 text-sm font-medium text-blue-100">/mo</span>
                        </div>
                    </CardHeader>
                    <CardContent className="relative flex flex-1 flex-col gap-6 px-8 pb-8">
                        <ul className="space-y-3 text-sm text-blue-50">
                            {[
                                "Unlimited workspaces",
                                "Unlimited contacts & CRM",
                                "Full booking engine",
                                "Invoicing & payments",
                                "Business analytics dashboard",
                                "Priority email support",
                            ].map((f) => (
                                <li key={f} className="flex items-center gap-3">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-white ring-1 ring-white/30">
                                        <Check className="h-3 w-3" />
                                    </span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto">
                            <Link href="/sign-up" className={cn(buttonVariants({ size: "lg" }), "w-full rounded-full bg-white text-blue-600 shadow-lg hover:bg-blue-50 hover:scale-[1.01] transition-all duration-200 font-bold")}>
                                Start Pro trial
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </div>
                    </CardContent>
                </Card>

                {/* Enterprise */}
                <Card className="group relative flex flex-col overflow-hidden border border-border/70 bg-gradient-to-br from-white/90 via-background to-blue-50/20 shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] hover:border-primary/40 hover:shadow-[0_24px_60px_-20px_rgba(59,130,246,0.22)] dark:border-white/10 dark:from-slate-900/90 dark:via-slate-950/90 dark:to-slate-900/80 dark:hover:border-sky-500/40">
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.11),transparent_55%)]" />
                    <CardHeader className="relative space-y-4 p-8">
                        <div className="space-y-1">
                            <CardTitle className="text-lg font-bold text-foreground">Enterprise</CardTitle>
                            <CardDescription className="text-sm text-muted-foreground">Custom solutions for multi-location businesses & agencies.</CardDescription>
                        </div>
                        <div className="flex items-end gap-1">
                            <span className="text-5xl font-black tracking-tight text-foreground">Custom</span>
                        </div>
                    </CardHeader>
                    <CardContent className="relative flex flex-1 flex-col gap-6 px-8 pb-8">
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            {[
                                "Everything in Pro",
                                "Multi-team workspaces",
                                "Custom integrations & API",
                                "Dedicated onboarding",
                                "SLA-backed uptime",
                                "24 / 7 account manager",
                            ].map((f) => (
                                <li key={f} className="flex items-center gap-3">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-sky-500/15 dark:text-sky-400">
                                        <Check className="h-3 w-3" />
                                    </span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto">
                            <Link href="/#faq" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full rounded-full hover:scale-[1.01] transition-all duration-200")}>
                                Contact sales
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Value-prop strip below cards */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
                {["No credit card for free plan", "Cancel any time", "Indian pricing (GST inclusive)", "Instant access after sign-up"].map((item) => (
                    <span key={item} className="flex items-center gap-2">
                        <BadgeCheck className="h-4 w-4 text-primary shrink-0 dark:text-sky-400" />
                        {item}
                    </span>
                ))}
            </div>
        </section>

    )
}


