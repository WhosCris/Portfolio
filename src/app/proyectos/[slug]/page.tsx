import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectPreview from "@/components/ProjectPreview";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p
    ? { title: `${p.title} — Cristian Ibarra`, description: p.summary.solution }
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <Header />
      <main className="container narrow case">
        <Link href="/#proyectos" className="link mono">
          ← Proyectos
        </Link>

        <div>
          <h1>{p.title}</h1>
          <p className="card__role mono">{p.role}</p>
        </div>

        <ul className="badges" aria-label="Tecnologías">
          {p.stack.map((t) => (
            <li key={t} className="badge">
              {t}
            </li>
          ))}
        </ul>

        <ProjectPreview slug={p.slug} className="case__preview" />

        <section>
          <h2>Problema</h2>
          <p className="muted">{p.summary.problem}</p>
        </section>

        <section>
          <h2>Solución</h2>
          <p className="muted">{p.summary.solution}</p>
        </section>

        <section>
          <h2>Decisiones de arquitectura</h2>
          <ul className="case__decisions">
            {p.decisions.map((d) => (
              <li key={d.title}>
                <h3>{d.title}</h3>
                <p className="muted">{d.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        {p.url && (
          <a
            className="btn btn--outline"
            href={p.url}
            target="_blank"
            rel="noreferrer"
          >
            Visitar {p.url.replace("https://", "")}
          </a>
        )}
      </main>
      <Footer />
    </>
  );
}
