import { Fragment, type ReactNode } from "react";
import type { Faq } from "../../data/pages.types";
import { EMAIL, links } from "../../data/site";

/**
 * The pieces the hire, service and guide pages are written in. They reuse the classes the case
 * studies already use, so these pages read as part of the site and add nothing to its stylesheet.
 * Links here are plain anchors rendered on the server: pulling in the client TransitionLink would
 * change the shared chunks every other page loads.
 */

/** The case studies' breadcrumb, drawn on the server with the same classes. */
export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-foreground/60">
        {items.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 ? (
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-3 shrink-0 text-foreground/40"
                aria-hidden="true"
              >
                <path d="M6 3l5 5-5 5" />
              </svg>
            ) : null}
            <li className="min-w-0">
              {item.href ? (
                <a
                  href={item.href}
                  className="inline-block py-1 transition-colors duration-[160ms] ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
                >
                  {item.label}
                </a>
              ) : (
                <span aria-current="page" className="inline-block text-foreground">
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ title, meta }: { title: string; meta?: string }) {
  return (
    <header className="mt-2 flex items-baseline justify-between gap-4">
      <h1 className="min-w-0 font-medium">{title}</h1>
      {meta ? <span className="shrink-0 font-mono text-xs text-foreground/60">{meta}</span> : null}
    </header>
  );
}

export function Text({ children }: { children: ReactNode }) {
  return <p className="text-pretty text-foreground/65">{children}</p>;
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8 flex flex-col gap-4">
      <h2 className="font-medium">{title}</h2>
      {children}
    </section>
  );
}

export function Lines({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="text-pretty text-foreground/65">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="flex flex-col gap-4">
      {items.map((step, index) => (
        <li key={step.title} className="flex flex-col gap-1">
          <span className="font-medium">
            <span className="font-mono text-xs text-foreground/60">{String(index + 1).padStart(2, "0")}</span>{" "}
            {step.title}
          </span>
          <span className="text-pretty text-foreground/65">{step.body}</span>
        </li>
      ))}
    </ol>
  );
}

export function Questions({ items }: { items: Faq[] }) {
  return (
    <div className="flex flex-col gap-6">
      {items.map((item) => (
        <div key={item.question} className="flex flex-col gap-1">
          <h3 className="font-medium">{item.question}</h3>
          <p className="text-pretty text-foreground/65">{item.answer}</p>
        </div>
      ))}
    </div>
  );
}

/** How to start, the same on every page. */
export function StartProject() {
  return (
    <Section title="Start a project">
      <Text>
        Email <a href={links.mail} className="link-inline">{EMAIL}</a> or{" "}
        <a href={links.cal} target="_blank" rel="noreferrer" className="link-inline">
          book a 30 minute call
        </a>{" "}
        with what you want made, a link to your current site or Figma file, and when you need it.
      </Text>
    </Section>
  );
}
