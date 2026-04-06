import Image from "next/image";
import { notFound } from "next/navigation";
import config from "@/app/data/config.json";

const placeholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="100%" height="100%" fill="#e4e4e7"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#71717a" font-family="Arial" font-size="28">${config.site.labels.imageFallback}</text></svg>`
  );

export function generateStaticParams() {
  return config.projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = config.projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{project.title}</h1>
        <p className="text-zinc-600 dark:text-zinc-300">{project.description}</p>
      </header>

      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
        <Image src={project.image || placeholder} alt={project.title} fill className="object-cover" />
      </div>

      <section className="space-y-3">
        <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {config.site.labels.techStack}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded-md border border-zinc-200 px-3 py-1 text-sm dark:border-zinc-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">{project.content}</p>
    </article>
  );
}
