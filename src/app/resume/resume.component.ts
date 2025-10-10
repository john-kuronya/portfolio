import { Component } from '@angular/core';

@Component({
  selector: 'app-resume',
  standalone: true,
  template: `
    <section class="resume" aria-labelledby="resume-title">
      <header class="resume__header">
        <h1 id="resume-title">John Kuronya</h1>
        <p class="resume__subtitle">Full-Stack Web Developer · IT Specialist</p>
        <div class="resume__actions">
          <!-- Update the href to match your actual file location -->
          <a href="resume/john-kuronya-resume.docx"
             download="John-Kuronya-Resume.docx"
             class="btn btn--primary">Download Resume</a>
        </div>
      </header>

      <!-- Intro + Skills -->
      <div class="resume__grid">
        <section aria-labelledby="summary-heading">
          <h2 id="summary-heading">Professional Summary</h2>
          <p>
            MEAN-stack web developer with a strong IT operations background. I build accessible,
            well-tested Angular front ends and Node/Express APIs backed by MongoDB. Highlights include
            responsive UIs, CI-ready pipelines, and performance-minded features. Years in enterprise IT
            sharpened my focus on reliability, documentation, automation, and pragmatic problem-solving.
          </p>
        </section>

        <aside aria-labelledby="skills-heading">
          <h2 id="skills-heading">Core Skills</h2>
          <ul class="chips">
            <li>Angular</li><li>TypeScript</li><li>RxJS</li>
            <li>Node.js</li><li>Express</li><li>REST APIs</li>
            <li>MongoDB</li><li>Mongoose</li>
            <li>Jest · TDD</li><li>CI/CD · GitHub Actions</li>
            <li>Microsoft & Linux</li><li>Networking · Firewalls</li>
            <li>Microsoft 365 · Teams</li>
            <li>Cisco · Fortinet</li>
          </ul>
        </aside>
      </div>

      <!-- Experience -->
      <section aria-labelledby="experience-heading" class="block">
        <h2 id="experience-heading">Experience</h2>
        <ol class="timeline">

          <li class="tl-item">
            <div class="tl-head">
              <h3>IT Specialist <span class="at">&#64; Valley Youth House</span></h3>
              <span class="tl-meta">Oct 2022 – Present · Bethlehem, PA</span>
            </div>
          </li>

          <li class="tl-item">
            <div class="tl-head">
              <h3>Network Support Specialist <span class="at">&#64; Solar Technology, Inc.</span></h3>
              <span class="tl-meta">Oct 2013 – Aug 2022 · Allentown, PA</span>
            </div>
            <ul class="bullets">
              <li>Managed company-wide network for internal and remote users.</li>
              <li>Supported PCs, notebooks, tablets, and servers.</li>
              <li>Administered Mitel phone system; trained employees.</li>
              <li>Configured and troubleshot remote cellular modems.</li>
              <li>Maintained company software; assisted website development.</li>
              <li>Delivered presentations and staff training.</li>
            </ul>
          </li>

          <li class="tl-item">
            <div class="tl-head">
              <h3>Network Engineer <span class="at">&#64; Expert Technology Associates</span></h3>
              <span class="tl-meta">Mar 2012 – Jun 2013 · Plymouth Meeting, PA</span>
            </div>
            <ul class="bullets">
              <li>Maintained multi-WAN load balancing, firewalls, routers, and switches.</li>
              <li>Supported VOIP devices and phones.</li>
              <li>Configured IPsec/SSL and site-to-site VPNs.</li>
            </ul>
          </li>

        </ol>
      </section>

      <!-- Education -->
      <section aria-labelledby="education-heading" class="block">
        <h2 id="education-heading">Education</h2>
        <ul class="edu">
          <li>
            <h3>Bellevue University</h3>
            <p><strong>B.S., Web Development</strong> · Sep 2024 – Mar 2026</p>
          </li>
          <li>
            <h3>Northampton Community College</h3>
            <p><strong>A.A.S., Web Development</strong> · May 2022 – May 2023</p>
          </li>
          <li>
            <h3>Network Learning Institute</h3>
            <p><strong>Certification:</strong> Cisco CCNA & CCNP · 2010 – 2011</p>
          </li>
          <li>
            <h3>Lehigh Carbon Community College</h3>
            <p><strong>A.A.S., Computer Forensics & Network Security</strong> · 2003 – 2005</p>
          </li>
        </ul>
      </section>
    </section>
  `,
  styles: [`
    :host { display:block; }

    .resume {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
      padding: 1.5rem;
    }

    .resume__header {
      text-align: center;
      margin-bottom: 1.25rem;
    }
    .resume__header h1 {
      font-family: Merriweather, Georgia, serif;
      font-size: clamp(1.6rem, 2.5vw, 2.2rem);
      margin: 0;
    }
    .resume__subtitle {
      margin: .35rem 0 0;
      color: var(--muted);
    }
    .resume__actions {
      margin-top: .8rem;
    }

    .btn {
      display:inline-block;
      padding:.6rem 1rem;
      border-radius:12px;
      border:1px solid var(--border);
      font-weight:600;
      transition: transform .12s ease, background .12s ease, border-color .12s ease;
    }
    .btn--primary { background: var(--brand); color:#0f1221; border-color: transparent; }
    .btn--primary:hover { transform: translateY(-1px); }

    .resume__grid {
      display: grid;
      gap: 1.25rem;
      grid-template-columns: 1.2fr .8fr;
      margin-top: .5rem;
    }

    h2 {
      font-size: 1.15rem;
      margin: 0 0 .5rem;
      font-family: Merriweather, Georgia, serif;
    }
    p { line-height: 1.7; margin: 0 0 .8rem; }

    .chips {
      list-style: none;
      padding: 0;
      margin: 0;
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

    .block { margin-top: 1.25rem; }

    .timeline {
      list-style: none;
      margin: 0;
      padding-left: 1rem;
      border-left: 2px solid var(--border);
    }
    .tl-item {
      position: relative;
      padding-left: .75rem;
      margin: 0 0 1rem;
    }
    .tl-item::before {
      content: "";
      position: absolute;
      left: -7px; top: .3rem;
      width: 10px; height: 10px;
      background: var(--brand);
      border-radius: 50%;
      box-shadow: 0 0 0 2px var(--panel);
      border: 1px solid var(--border);
    }
    .tl-head h3 {
      margin: 0 0 .15rem;
      font-size: 1.02rem;
    }
    .tl-head .at { color: var(--muted); font-weight: 400; }
    .tl-meta {
      display: inline-block;
      color: var(--muted);
      font-size: .92rem;
      margin-bottom: .35rem;
    }
    .bullets { margin: .25rem 0 0; padding-left: 1rem; }
    .bullets li { margin: .15rem 0; }

    .edu {
      list-style:none; padding:0; margin:0;
      display:grid; gap:.75rem;
    }
    .edu h3 { margin:0 0 .15rem; font-size:1.02rem; }
    .edu p { margin:0; color: var(--muted); }

    @media (max-width: 960px){
      .resume__grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ResumeComponent {}
