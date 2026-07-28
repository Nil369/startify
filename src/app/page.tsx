import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ModeToggle } from "@/components/mode-toggle";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <Card className="w-full max-w-xl border shadow-lg">
        <CardContent className="flex flex-col items-center gap-8 p-10">

          <div className="absolute right-6 top-6">
            <ModeToggle />
          </div>

          <Image
            src="/logo.png"
            alt="Startify"
            width={90}
            height={90}
			className="bg-[#DFEFFD] rounded-lg"
            priority
          />

          <div className="space-y-3 text-center">
            <h1 className="text-5xl font-bold tracking-tight">
              Startify
            </h1>

            <p className="text-muted-foreground">
              The Business Operating System
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-blue-500" />
              Under Development
            </div>
          </div>

          <div className="flex gap-3">
            <Button>
              Launch App
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Link
              href="https://github.com/nil369/startify"
              target="_blank"
            >
              <Button variant="outline">
                GitHub
              </Button>
            </Link>
          </div>

        </CardContent>
      </Card>
    </main>
  );
}