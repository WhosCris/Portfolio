import Link from "next/link";
import { site, nav } from "@/data/site";

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="brand">
          <span>{site.name}</span>
          <span className="mono tag">{site.tag}</span>
        </Link>
        <nav aria-label="Principal" className="nav">
          {nav.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
