import config from "@/app/data/config.json";

export default function AboutPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">{config.profile.name}</h1>
        <p className="text-zinc-600 dark:text-zinc-300">{config.profile.role}</p>
        <p className="max-w-3xl leading-relaxed text-zinc-700 dark:text-zinc-300">{config.profile.bio}</p>
      </header>

      <section className="space-y-3">
        <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {config.site.labels.skills}
        </h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {config.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-700"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {config.site.labels.email}
        </p>
        <a
          href={`mailto:${config.profile.email}`}
          className="block text-blue-600 hover:underline dark:text-blue-400"
        >
          {config.profile.email}
        </a>

        <p className="pt-2 text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {config.site.labels.github}
        </p>
        <a
          href={config.profile.github}
          target="_blank"
          rel="noreferrer"
          className="block text-blue-600 hover:underline dark:text-blue-400"
        >
          {config.profile.github}
        </a>
      </section>
    </section>
  );
}
