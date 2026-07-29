import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, House } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
	return (
		<main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.14),transparent_36%),linear-gradient(to_bottom,rgba(248,250,252,0.98),rgba(241,245,249,0.9))] px-4 py-16 dark:bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_36%),linear-gradient(to_bottom,rgba(2,6,23,0.98),rgba(15,23,42,0.96))]">
			<Card className="w-full max-w-5xl overflow-hidden border-border/70 bg-background/80 shadow-[0_30px_100px_-40px_rgba(15,23,42,0.5)] backdrop-blur-xl">
				<CardContent className="grid gap-10 p-6 md:grid-cols-[0.95fr_1.05fr] md:items-center md:p-10">
					<div className="space-y-6">
						<div className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">
							404 not found
						</div>
						<div className="space-y-4">
							<h1 className="text-4xl font-black tracking-tight text-balance text-slate-950 dark:text-white md:text-5xl">This page drifted out of orbit.</h1>
							<p className="max-w-xl text-base leading-7 text-muted-foreground md:text-lg">The page you tried to open does not exist, but Startify is still here. Head back to the homepage or use the top-level navigation to continue exploring.</p>
						</div>

						<div className="flex flex-col gap-3 sm:flex-row">
							<Link href="/" className={buttonVariants({ size: "lg" })}>
								<House className="mr-2 h-4 w-4" />
								Go home
							</Link>
							<Link href="/" className={buttonVariants({ variant: "outline", size: "lg" })}>
								<ArrowLeft className="mr-2 h-4 w-4" />
								Back to landing
							</Link>
						</div>
					</div>

					<div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-white/70 p-4 shadow-sm dark:bg-white/5">
						<Image
							src="https://cdn.undraw.co/illustrations/page-not-found_6wni.svg?type=svg"
							alt="Page not found illustration"
							width={1200}
							height={900}
							className="h-auto w-full"
							priority
						/>
					</div>
				</CardContent>
			</Card>
		</main>
	);
}