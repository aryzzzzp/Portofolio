import Image from "next/image";
import Link from "next/link";
import config from "@/app/data/config.json";

export default function HomePage() {
  return (
    <section className="grid grid-cols-1 items-center gap-10 py-6 md:py-10 lg:grid-cols-2 lg:gap-14">
      <div className="order-2 space-y-6 lg:order-1">
        <p className="text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {config.profile.role}
        </p>

        <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
          <span className="bg-linear-to-r from-blue-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-violet-400 dark:to-fuchsia-300">
            {config.profile.name}
          </span>
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-lg">
          {config.profile.bio}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/projects"
            className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Lihat Proyek
          </Link>

          <Link
            href={config.profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-800 transition-all duration-300 hover:scale-105 hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-800"
          >
            GitHub Saya
          </Link>
        </div>
      </div>

      <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
        <div className="relative h-64 w-64 overflow-hidden rounded-2xl border border-zinc-200 shadow-xl shadow-zinc-300/40 transition-all duration-300 hover:scale-105 dark:border-zinc-700 dark:shadow-zinc-900/40 md:h-80 md:w-80">
          <Image
            src="/images/profile.jpg"
            alt={config.profile.name}
            fill
            priority
            sizes="(max-width: 768px) 256px, 320px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

