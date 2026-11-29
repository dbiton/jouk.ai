import Image from "next/image";
import { site } from "@/content";

export default function Home() {
  const { hero } = site;

  return (
    <>
      <header className="container header">
        <span className="logo">
          <span className="logo-mark" aria-hidden="true" />
          {site.name}
        </span>
      </header>

      <main className="container hero">
        <h1>{hero.headline}</h1>
        <Image
          className="roach-gif"
          src="/rgb-roach.gif"
          alt={hero.gifAlt}
          width={200}
          height={200}
          loading="eager"
          unoptimized
        />
        <p>{hero.subheadline}</p>
        <p className="footnote">{hero.footnote}</p>
      </main>

      <footer className="container footer">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </>
  );
}
