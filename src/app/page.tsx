const links = [
  { label: "Email", href: "mailto:hello@example.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="border-b border-zinc-200/80 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
          <span className="text-sm font-medium tracking-wide">Raghav</span>
          <nav className="flex gap-6 text-sm text-zinc-600 dark:text-zinc-400">
            <a href="#about" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
              About
            </a>
            <a href="#contact" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-16 sm:py-24">
        <section className="mb-20">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Personal website
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl sm:leading-tight">
            Hi, I&apos;m Raghav.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Welcome to my corner of the web. I build things, learn constantly, and
            share what I discover along the way.
          </p>
        </section>

        <section id="about" className="mb-20">
          <h2 className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            About
          </h2>
          <div className="space-y-4 text-base leading-7 text-zinc-700 dark:text-zinc-300">
            <p>
              This site is a starting point for projects, writing, and updates.
              Replace this section with your story, interests, and what you&apos;re
              working on right now.
            </p>
            <p>
              Built with Next.js and Tailwind CSS — fast, modern, and easy to extend
              as the site grows.
            </p>
          </div>
        </section>

        <section id="contact">
          <h2 className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Contact
          </h2>
          <ul className="flex flex-wrap gap-3">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex items-center rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white dark:border-zinc-700 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-900"
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-zinc-200/80 px-6 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <p>&copy; {new Date().getFullYear()} Raghav. All rights reserved.</p>
      </footer>
    </div>
  );
}
