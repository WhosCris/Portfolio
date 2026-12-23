import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectPreview from "@/components/ProjectPreview";
import TypewriterText from "@/components/TypewriterText";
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
          <h1>
            <TypewriterText text={p.title} speed={30} />
          </h1>
          <p className="card__role mono">
            <TypewriterText text={p.role} speed={13} />
          </p>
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
          <h2>
            <TypewriterText text="Problema" speed={30} />
          </h2>
          <p className="muted">
            <TypewriterText text={p.summary.problem} speed={13} />
          </p>
        </section>

        <section>
          <h2>
            <TypewriterText text="Solución" speed={30} />
          </h2>
          <p className="muted">
            <TypewriterText text={p.summary.solution} speed={13} />
          </p>
        </section>

        <section>
          <h2>
            <TypewriterText text="Decisiones de arquitectura" speed={30} />
          </h2>
          <ul className="case__decisions">
            {p.decisions.map((d) => (
              <li key={d.title}>
                <h3>
                  <TypewriterText text={d.title} speed={30} />
                </h3>
                <p className="muted">
                  <TypewriterText text={d.detail} speed={13} />
                </p>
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
