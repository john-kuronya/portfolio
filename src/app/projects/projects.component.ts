import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <section aria-labelledby="projects-title">
      <h1 id="projects-title">Projects</h1>
      <p>Selected work demonstrating Angular front-ends, REST APIs, and data-driven features.</p>

      <div class="grid">
        <article class="card">
          <h2>In-N-Out-Books API</h2>
          <p>RESTful API with Node/Express and MongoDB; Jest tests and GitHub Actions CI.</p>
          <a href="#" aria-disabled="true">Live Demo</a>
        </article>

        <article class="card">
          <h2>Pets-R-Us Portal</h2>
          <p>Angular app with routing, forms, and accessibility improvements; mobile-first design.</p>
          <a href="#" aria-disabled="true">Case Study</a>
        </article>

        <article class="card">
          <h2>Portfolio Site</h2>
          <p>This site—MEAN stack, semantic HTML, keyboard navigation, and route announcements.</p>
          <a routerLink="/home">Go Home</a>
        </article>
      </div>
    </section>
  `,
  styles: [`
    :host { display:block; }
    .grid { display:grid; gap:1rem; grid-template-columns: repeat(3, 1fr); }
    .card { background: var(--panel); border:1px solid var(--border); border-radius: var(--radius); padding:1rem; }
    .card h2 { margin:.2rem 0 .4rem; font-size:1.05rem; }
    a[aria-disabled="true"]{ opacity:.6; pointer-events:none; }
    @media (max-width: 960px){ .grid { grid-template-columns: 1fr; } }
  `]
})
export class ProjectsComponent {}

