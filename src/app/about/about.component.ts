import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section class="about" aria-labelledby="about-title">
      <header class="about__header">
        <h1 id="about-title">About Me</h1>
        <p class="about__subtitle">Full-Stack Web Developer · IT Specialist</p>
      </header>

      <div class="about__grid">
        <!-- Main -->
        <section aria-labelledby="who-heading">
          <h2 id="who-heading">Who I Am</h2>
          <p>
            I moved from enterprise IT into full-stack development because I love turning real business
            problems into simple, reliable software solutions. Years in operations taught me how much
            uptime, security, and clarity matter when people depend on your systems. Now I bring that
            reliability mindset to my work, pairing thoughtful UI/UX with maintainable, well tested code.
            I’m comfortable across the stack; building responsive front ends with Angular and TypeScript,
            designing clean APIs with Node.js, and working with databases and cloud services to ship
            features that scale.
          </p>

          <p>
            I work best in cross functional teams where designers, developers, and stakeholders share a
            clear definition of “done.” I keep communication straightforward, surface trade offs early,
            and use sketches, quick prototypes, and data to align decisions. My ops background shows up in
            the details; meaningful logs, sensible metrics, error handling that fails gracefully, and
            guardrails that protect customers without slowing delivery.
          </p>

          <div class="callout">
            <strong>What I value:</strong> clean architecture, accessibility, and developer experience.
            That means modular components, predictable data flow, and code that’s easy to read the day
            after a deadline. My goal on every project is the same; reduce complexity for users and for
            the team maintaining the product.
          </div>

          <h2>My Philosophy</h2>
          <p>
            I like to ship small changes, test them early, and see how they behave in the real world.
            That keeps problems tiny and easy to fix. I watch the basics; speed, errors, and what people
            actually click, so decisions aren’t guesses. If the data says we missed, we adjust and try
            again. Simple, steady progress beats big, risky releases.
          </p>

          <ul class="principles">
            <li><strong>Strong typing:</strong> use TypeScript to catch issues before runtime.</li>
            <li><strong>Predictable state:</strong> make data flow easy to follow and debug.</li>
            <li><strong>Performance as a feature:</strong> set goals and keep bundles lean.</li>
            <li><strong>Reliability by design:</strong> helpful logs, sensible alerts, clear errors.</li>
            <li><strong>Docs as part of the product:</strong> short guides, readable decisions, smooth onboarding.</li>
            <li><strong>Guardrails:</strong> CI/CD, automated tests, and reviews so we can move fast safely.</li>
          </ul>
        </section>

        <!-- Sidebar -->
        <aside class="about__side" aria-labelledby="facts-heading">
          <h2 id="facts-heading">Quick Facts</h2>
          <ul class="facts">
            <li><strong>Location:</strong> Walnutport, PA</li>
            <li><strong>Focus:</strong> Angular · Node/Express · MongoDB</li>
            <li><strong>Strengths:</strong> Reliability, UX, clear communication</li>
          </ul>

          <h3>Toolbox</h3>
          <ul class="chips">
            <li>Angular</li><li>TypeScript</li><li>RxJS</li>
            <li>Node.js</li><li>Express</li><li>REST APIs</li>
            <li>MongoDB</li><li>Jest · TDD</li><li>CI/CD</li>
          </ul>

          <h3>How I Work</h3>
          <ul class="list">
            <li>Accessible UI patterns (aiming for WCAG AA).</li>
            <li>Performance budgets and on-demand loading.</li>
            <li>Meaningful metrics, traces, and logs.</li>
            <li>Small pull requests with clear, testable changes.</li>
          </ul>
        </aside>
      </div>
    </section>
  `,
  styles: [`
    :host { display:block; }

    .about {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
      padding: 1.5rem;
    }

    .about__header { text-align: center; margin-bottom: 1rem; }
    .about__header h1 {
      font-family: Merriweather, Georgia, serif;
      font-size: clamp(1.6rem, 2.5vw, 2.2rem);
      margin: 0;
    }
    .about__subtitle { margin:.35rem 0 0; color: var(--muted); }

    .about__grid {
      display:grid; gap: 1.25rem;
      grid-template-columns: 1.3fr .7fr;
    }

    h2 {
      font-size: 1.15rem;
      margin: 0 0 .5rem;
      font-family: Merriweather, Georgia, serif;
    }
    h3 { margin: .8rem 0 .4rem; font-size: 1.02rem; }
    p { line-height: 1.75; margin: 0 0 .9rem; color: var(--text); }

    .callout {
      border-left: 3px solid var(--brand);
      background: rgba(124,156,255,.08);
      padding: .75rem .9rem;
      border-radius: 8px;
      margin: .75rem 0 1rem;
    }

    .principles {
      list-style: none; padding-left: 0; margin: .4rem 0 1rem;
    }
    .principles li { margin: .25rem 0; }
    .principles strong { font-weight: 600; }

    .about__side {
      background: #0c0f1e;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: .9rem;
      box-shadow: var(--shadow);
    }
    .facts { list-style:none; padding:0; margin:0 0 .5rem; }
    .facts li { margin: .25rem 0; color: var(--text); }

    .chips {
      list-style: none; padding: 0; margin: .25rem 0 .75rem 0;
      display: flex; flex-wrap: wrap; gap: .5rem;
    }
    .chips li {
      font-family: "Source Code Pro", ui-monospace, monospace;
      font-size: .9rem;
      padding: .25rem .6rem;
      border-radius: 999px;
      background:#0c0f1e;
      border:1px solid var(--border);
      color:#cfe2ff;
    }

    .list { padding-left: 1rem; margin: .25rem 0 0; }
    .list li { margin: .25rem 0; color: var(--muted); }

    @media (max-width: 960px){
      .about__grid { grid-template-columns: 1fr; }
    }
  `]
})
export class AboutComponent {}


