import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Hero -->
    <section class="hero">
      <div class="hero__grid">
        <div class="hero__copy">
          <h1>Building reliable web apps with the <span>MEAN</span> stack</h1>
          <p class="lead">
            I’m John Kuronya, an IT pro turned full-stack web developer. I design and build
            well tested, accessible, and maintainable applications with Angular, Node.js,
            Express, and MongoDB. I’m equally comfortable writing REST APIs, shaping UI/UX,
            and deploying to cloud environments.
          </p>
          <div class="cta">
            <a routerLink="404" class="btn btn--primary">View Featured Work</a>
            <a href="resume/John-Kuronya-Resume.docx"
              download="John-Kuronya-Resume.docx"
              class="btn btn--ghost">
              Download Resume
            </a>
          </div>
          <ul class="badges" aria-label="Key skills">
            <li>Angular</li><li>TypeScript</li><li>Node.js</li><li>Express</li><li>MongoDB</li><li>Jest/TDD</li>
          </ul>
        </div>
        <div class="hero__media">
          <img src="assets/developer_desk_image.jpg" alt="Developer desk with dual monitors and code on screen">
        </div>
      </div>
    </section>

    <!-- About short -->
    <section class="about">
      <h2>From enterprise IT to modern web development</h2>
      <p>
        Over the past few years I’ve transitioned from a hands-on network administrator to a
        full-stack engineer focused on building practical solutions that hold up in the real world.
        My background in operations taught me to value reliability, clear documentation, and
        thoughtful automation. Today, I bring that mindset to every project: clean architecture,
        strong typing with TypeScript, end-to-end testing, and CI-ready code. I’ve delivered REST
        services, component libraries, responsive front-ends, and data-driven features, always
        prioritizing performance and maintainability. I gravitate toward Angular for its structure
        and tooling, and I lean on Node/Express and MongoDB for rapid, schema-flexible APIs. When
        teamwork calls, I communicate clearly, break down problems, and write code that others enjoy
        working with. If you’re looking for a developer who blends real-world IT pragmatism with
        modern engineering practices, I’d love to contribute to your team’s next release.
      </p>
      <div class="gallery">
        <figure>
          <img src="assets/code_review.png" alt="Collaborative code review">
          <figcaption>Reviewing pull requests with a focus on clarity and tests.</figcaption>
        </figure>
        <figure>
          <img src="assets/Angular-JS-and-Node-JS.png" alt="Angular and Node.js integration diagram">
          <figcaption>Angular front-end talking to a Node/Express API.</figcaption>
        </figure>
        <figure>
          <img src="assets/Angular_grid.png" alt="Grid of project thumbnails">
          <figcaption>Selected projects across UI, API, and data layers.</figcaption>
        </figure>
        <figure>
          <img src="assets/Angular_workspace.jpg" alt="Workspace">
          <figcaption>Day-to-day workflow: Angular, Jest, and MongoDB.</figcaption>
        </figure>
      </div>
    </section>

    <!-- Value props -->
    <section class="features">
      <article>
        <h3>Typed & Tested</h3>
        <p>TypeScript first, with unit and integration tests to keep regressions out of production.</p>
      </article>
      <article>
        <h3>Performance-minded</h3>
        <p>Fast by design: on-demand loading, efficient updates, lightweight files.
        </p>
      </article>
      <article>
        <h3>DevOps friendly</h3>
        <p>Clear environments, npm scripts, and CI-ready builds that are easy to ship.</p>
      </article>
    </section>
  `,
  styles: [`
    /* Inherit fonts from app.component (Inter, Merriweather, Source Code Pro) */
    :host { display:block; }

    .hero {
      background:
        radial-gradient(800px 300px at 80% -10%, rgba(124,156,255,.20), transparent 60%),
        linear-gradient(180deg, rgba(124,156,255,.06), rgba(0,0,0,0));
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 2rem;
      box-shadow: var(--shadow);
    }
    .hero__grid {
      display:grid; grid-template-columns: 1.2fr .8fr; gap: 2rem; align-items: center;
    }
    .hero__copy h1 {
      font-family: Merriweather, Georgia, serif;
      font-size: clamp(1.6rem, 2.8vw, 2.4rem);
      margin: 0 0 .6rem;
    }
    .hero__copy h1 span { color: var(--brand-2); }
    .lead { color: var(--muted); line-height: 1.6; font-size: 1.05rem; }
    .cta { margin-top: 1rem; display:flex; gap: .8rem; }
    .btn {
      display:inline-block; padding: .7rem 1rem; border-radius: 12px; border:1px solid var(--border);
      transition: transform .12s ease, background .12s ease, border-color .12s ease;
      font-weight: 600;
    }
    .btn--primary { background: var(--brand); color:#0f1221; border-color: transparent; }
    .btn--primary:hover { transform: translateY(-1px); }
    .btn--ghost:hover { border-color: var(--brand); background: rgba(124,156,255,.12); }

    .hero__media img {
      width: 100%; height: auto; border-radius: 14px; border:1px solid var(--border);
      display:block;
    }

    .badges { display:flex; flex-wrap: wrap; gap: .5rem; padding:0; margin: 1rem 0 0; list-style:none; }
    .badges li {
      font-family: "Source Code Pro", ui-monospace, monospace;
      font-size:.9rem; padding:.25rem .6rem; border-radius: 999px;
      background:#0c0f1e; border:1px solid var(--border); color:#cfe2ff;
    }

    .about { margin-top: 2rem; }
    .about h2 {
      font-family: Merriweather, Georgia, serif; margin: 0 0 .6rem; font-size: 1.6rem;
    }
    .about p { color: var(--text); line-height: 1.8; margin: 0 0 1.2rem; }

    .gallery {
      display:grid; gap: 1rem; grid-template-columns: repeat(4, 1fr);
    }
    .gallery figure { margin: 0; }
    .gallery img {
      width:100%; height: 170px; object-fit: cover;
      border-radius: 12px; border:1px solid var(--border);
      display:block;
    }
    .gallery figcaption {
      font-size: .85rem; color: var(--muted); margin-top: .35rem;
    }

    .features {
      margin-top: 2rem;
      display:grid; gap: 1rem; grid-template-columns: repeat(3, 1fr);
    }
    .features article {
      background: var(--panel); border:1px solid var(--border);
      border-radius: var(--radius); padding: 1rem; box-shadow: var(--shadow);
    }
    .features h3 { margin: 0 0 .35rem; font-size: 1.05rem; }
    .features p { margin: 0; color: var(--muted); }

    @media (max-width: 960px){
      .hero__grid { grid-template-columns: 1fr; }
      .gallery { grid-template-columns: repeat(2, 1fr); }
      .features { grid-template-columns: 1fr; }
    }
  `]
})
export class HomeComponent {}

