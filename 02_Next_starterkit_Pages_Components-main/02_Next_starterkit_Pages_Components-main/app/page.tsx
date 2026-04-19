import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="w-full max-w-4xl bg-white px-8 py-20 sm:px-16">
        <div className="flex flex-col gap-6 text-center sm:text-left">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            UX/UI Reactiviteit
          </p>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight text-zinc-900 sm:text-5xl">
            Analyse van drie artikels van De Standaard
          </h1>

          <p className="max-w-2xl text-lg leading-8 text-zinc-600">
            Voor deze opdracht analyseer ik drie artikels op basis van UX- en
            UI-principes zoals leesbaarheid, typografie, visuele hiërarchie,
            witruimte en navigatie.
          </p>
        </div>

        <section className="mt-12 grid gap-6">
          <div className="rounded-2xl border border-zinc-200 p-6 shadow-sm">
            <p className="mb-2 text-sm uppercase tracking-wide text-zinc-500">
              Artikel 1
            </p>
            <h2 className="text-2xl font-semibold text-zinc-900">
              Leidt AI-slop tot de dood van sociale media?
            </h2>
            <p className="mt-3 text-zinc-600">
              Een artikel over AI-gegenereerde content, algoritmes en de vraag
              of sociale media nog wel echt sociaal zijn.
            </p>
            <div className="mt-5">
              <Link href="/page-1">
                <Button>Bekijk artikel 1</Button>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 p-6 shadow-sm">
            <p className="mb-2 text-sm uppercase tracking-wide text-zinc-500">
              Artikel 2
            </p>
            <h2 className="text-2xl font-semibold text-zinc-900">
              Vibecoding: zo maak je in enkele minuten je eigen games, websites
              en apps met AI
            </h2>
            <p className="mt-3 text-zinc-600">
              Een artikel over coderen met AI, eenvoudige browsergames en het
              bouwen van apps met tools zoals ChatGPT en VS Code.
            </p>
            <div className="mt-5">
              <Link href="/page-2">
                <Button>Bekijk artikel 2</Button>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 p-6 shadow-sm">
            <p className="mb-2 text-sm uppercase tracking-wide text-zinc-500">
              Artikel 3
            </p>
            <h2 className="text-2xl font-semibold text-zinc-900">
              Was het verzet van Dario Amodei tegen minister Hegseth het
              “Ik ben Spartacus!”-moment van Silicon Valley?
            </h2>
            <p className="mt-3 text-zinc-600">
              Een artikel over AI, ethische standpunten in Silicon Valley en de
              politieke spanning rond big tech.
            </p>
            <div className="mt-5">
              <Link href="/page-3">
                <Button>Bekijk artikel 3</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}