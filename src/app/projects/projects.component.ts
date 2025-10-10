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
          <a href="https://in-n-out-books-ur2q.onrender.com" target="_blank" rel="noopener noreferrer">
          In-N-Out-Books
          </a>
        </article>

        <article class="card">
          <h2>Restful API Code</h2>
          <p>The code for the In-N-Out-Books project. </p>
          <a href="https://github.com/john-kuronya/In-N-Out-Books" target="_blank" rel="noopener noreferrer">
          In-N-Out-Books Code
          </a>
        </article>

        <article class="card">
          <h2>Portfolio Site</h2>
          <p>This site, a MEAN stack application, features semantic HTML, keyboard navigation, and route announcements.</p>
          <a href="https://github.com/john-kuronya/portfolio" target="_blank" rel="noopener noreferrer">
          Portfolio Code
          </a>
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

