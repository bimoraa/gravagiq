import Image from "next/image";

export function __GravagiqPage() {

  return (

    <main className="relative isolate min-h-screen overflow-hidden">

      <div className="gravagiq_grid absolute inset-0 -z-20 opacity-60" />
      <div className="gravagiq_glow absolute -right-40 -top-40 -z-10 size-[34rem] rounded-full" />

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 sm:px-10 lg:px-16">

        <header className="flex items-center justify-between border-b border-white/15 pb-5">

          <a className="flex items-center gap-3" href="#top" aria-label="Gravagiq home">

            <Image src="/brand/northstar.svg" alt="" width={34} height={36} priority />
            <span className="font-rounded text-sm font-medium tracking-[0.28em] text-white/80">GRAVAGIQ</span>

          </a>

          <span className="font-text text-xs uppercase tracking-[0.24em] text-white/45">New project / 001</span>

        </header>

        <section id="top" className="flex flex-1 flex-col justify-center py-24 sm:py-32">

          <p className="mb-8 font-rounded text-xs font-medium uppercase tracking-[0.34em] text-[#f0b35b]">
            A clean starting point
          </p>

          <h1 className="max-w-4xl font-display text-[clamp(4rem,11vw,9.5rem)] leading-[0.86] tracking-[-0.075em] text-[#f2f3ec]">
            Make room
            <br />
            for <span className="text-[#f0b35b]">what&apos;s next.</span>
          </h1>

          <div className="mt-12 flex max-w-2xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">

            <p className="max-w-md font-text text-lg leading-relaxed text-white/60">
              Gravagiq is ready for its first idea. This starter shell keeps the surface calm while the product takes shape.
            </p>

            <a
              className="inline-flex w-fit items-center gap-3 rounded-full border border-[#f0b35b] px-5 py-3 font-rounded text-sm font-medium text-[#f0b35b] transition-colors hover:bg-[#f0b35b] hover:text-[#07110f]"
              href="#brief"
            >
              Explore the brief
              <span aria-hidden="true">↗</span>
            </a>

          </div>

        </section>

        <footer id="brief" className="flex flex-col gap-4 border-t border-white/15 py-5 text-xs uppercase tracking-[0.2em] text-white/40 sm:flex-row sm:items-center sm:justify-between">

          <span>Built with Next.js</span>
          <span>Local fonts / ready to build</span>

        </footer>

      </div>

    </main>
  );
}
