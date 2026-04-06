import Image from "next/image";
import Link from "next/link";
import config from "@/app/data/config.json";

const placeholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="100%" height="100%" fill="#e4e4e7"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#71717a" font-family="Arial" font-size="28">${config.site.labels.imageFallback}</text></svg>`
  );

export default function ProjectsPage() {
  return (
    <section>
      <div className="grid gap-5 sm:grid-cols-2">
        {config.projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group overflow-hidden rounded-xl border border-zinc-200 transition hover:border-zinc-300 hover:shadow-sm dark:border-zinc-800 dark:hover:border-zinc-700"
          >
            <div className="relative aspect-video w-full bg-zinc-100 dark:bg-zinc-800">
              <Image
                src={project.image || placeholder}
                alt={project.title}
                fill
                className="object-cover transition group-hover:scale-[1.01]"
              />
            </div>
            <article className="space-y-2 p-4">
              <h2 className="text-lg font-semibold">{project.title}</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">{project.description}</p>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
