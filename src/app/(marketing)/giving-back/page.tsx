import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import gb from "@/lib/gives-back.json";

// Content is generated from the shared Trident Gives Back data file
// (01_TEG/00_Trident Event Group/01 Marketing/Website/gives-back/data.json in the
// Empire repo). Edit that file and run its build.py; never hand-edit gives-back.json.

export const metadata: Metadata = pageMetadata({
  title: "Trident Music Gives Back",
  description: gb.division.meta_description,
  path: "/giving-back",
});

// Headings carry a trusted <em> accent from our own data file.
function Html({ html, as: Tag = "span", className }: { html: string; as?: "h1" | "h2" | "span"; className?: string }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

const eyebrow = "text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-5";
const h2 = "text-3xl md:text-5xl font-[family-name:var(--font-playfair)] leading-[1.1] tracking-tight [&_em]:italic [&_em]:opacity-70";
const section = "py-20 md:py-28 px-6 md:px-12 border-t border-theme";

export default function Page() {
  const mailto = `mailto:${gb.ask.email}?subject=${encodeURIComponent(`${gb.ask.subject} (Music)`)}`;
  return (
    <>
      <section className="pt-36 pb-20 md:pt-48 md:pb-28 px-6 md:px-12 text-center">
        <p className={eyebrow}>Trident Music Gives Back</p>
        <Html
          as="h1"
          html={gb.division.hero_html}
          className="mx-auto max-w-4xl text-5xl md:text-7xl font-[family-name:var(--font-playfair)] leading-[1.03] tracking-tight [&_em]:italic [&_em]:opacity-70"
        />
        <p className="mx-auto mt-8 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">{gb.division.lede}</p>
        <a
          href="#stories"
          className="mt-10 inline-block border border-theme px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-foreground hover:text-background transition-colors"
        >
          See who we&rsquo;ve stood beside
        </a>
      </section>

      <section className={section}>
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[5fr_7fr] md:gap-24">
          <div>
            <p className={eyebrow}>Why we do this</p>
            <Html as="h2" html={gb.why.heading_html} className={h2} />
          </div>
          <div>
            {gb.why.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mb-6 font-[family-name:var(--font-playfair)] text-lg md:text-xl leading-relaxed">
                {p}
              </p>
            ))}
            <p className="mt-10 text-sm font-semibold">
              {gb.why.signature}
              <span className="block font-normal text-muted-foreground">{gb.why.signature_role}</span>
            </p>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className="mx-auto max-w-6xl">
          <p className={eyebrow}>What we give</p>
          <Html as="h2" html={gb.division.give_heading_html} className={h2} />
          <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">{gb.scopeNote}</p>
          <ul className="mt-12 grid gap-px border border-theme bg-[var(--border)] md:grid-cols-3">
            {gb.division.give.map((g) => (
              <li key={g.title} className="bg-background p-8">
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl">{g.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 px-6 md:px-12 border-t border-theme" aria-label="Giving back by the numbers">
        <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-20 gap-y-10 text-center">
          {gb.stats.map((s) => (
            <li key={s.label}>
              <span className="block font-[family-name:var(--font-playfair)] text-5xl md:text-6xl leading-none">{s.num}</span>
              <span className="mt-3 block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${section} text-center`}>
        <p className={eyebrow}>The people we&rsquo;ve stood beside</p>
        <div className="mx-auto mt-6 flex max-w-5xl flex-wrap justify-center gap-4">
          {gb.orgs.map((o) => {
            const inner = o.logo ? (
              <Image src={o.logo} alt={o.name} width={420} height={168} className="max-h-full w-auto object-contain grayscale opacity-75 transition motion-reduce:transition-none group-hover:grayscale-0 group-hover:opacity-100" />
            ) : (
              <span className="font-[family-name:var(--font-playfair)] text-neutral-800">{o.name}</span>
            );
            const cls = "group flex h-24 w-[46%] md:w-52 items-center justify-center rounded-md border border-black/5 bg-white px-6 py-4 transition motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-xl";
            return o.url ? (
              <a key={o.id} href={o.url} target="_blank" rel="noopener noreferrer" title={o.name} className={cls}>{inner}</a>
            ) : (
              <span key={o.id} title={o.name} className={cls}>{inner}</span>
            );
          })}
        </div>
      </section>

      <section id="stories" className={section}>
        <div className="mx-auto max-w-6xl">
          <p className={eyebrow}>The stories</p>
          <Html as="h2" html={gb.division.stories_heading_html} className={h2} />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {gb.stories.map((s) => (
              <article key={s.id} className="flex flex-col rounded-sm border border-theme bg-[var(--card)] p-8">
                <p className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  <time dateTime={s.date}>{s.dateLabel}</time>
                  <span className="text-foreground/80">{s.orgs.join(" · ")}</span>
                </p>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl leading-tight">{s.title}</h3>
                <p className="mt-4 mb-6 text-muted-foreground leading-relaxed">{s.story}</p>
                <p className="mt-auto border-t border-theme pt-5 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">What we brought</p>
                <p className="mt-2">{s.gave}</p>
                {s.alongside.length > 0 && (
                  <p className="mt-2 text-sm text-muted-foreground">Alongside Trident {s.alongside.join(", ")}.</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 px-6 md:px-12 border-t border-theme text-center">
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Trident Music is one part of a bigger habit. See everything{" "}
          <a href="https://www.tridenteventgroup.ca/giving-back" className="text-foreground underline underline-offset-4">
            Trident Event Group has given back
          </a>{" "}
          across music, photo booths, film, photography and AV.
        </p>
      </section>

      <section className={`${section} text-center`}>
        <p className={eyebrow}>{gb.ask.eyebrow}</p>
        <Html as="h2" html={gb.ask.heading_html} className={`${h2} mx-auto max-w-3xl`} />
        <p className="mx-auto mt-6 max-w-2xl text-muted-foreground leading-relaxed">{gb.ask.body}</p>
        <ul className="mx-auto mt-10 grid max-w-2xl gap-3 text-left">
          {gb.ask.rules.map((r) => (
            <li key={r} className="border border-theme px-5 py-4 text-sm text-muted-foreground">{r}</li>
          ))}
        </ul>
        <a
          href={mailto}
          className="mt-10 inline-block bg-foreground text-background px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-foreground/90 transition-colors"
        >
          {gb.ask.button}
        </a>
        <p className="mx-auto mt-14 max-w-xl font-[family-name:var(--font-playfair)] italic text-lg text-muted-foreground">{gb.thanks}</p>
      </section>
    </>
  );
}
