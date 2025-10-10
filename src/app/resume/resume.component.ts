import { Component } from '@angular/core';

@Component({
  selector: 'app-resume',
  standalone: true,
  template: `
    <section aria-labelledby="resume-title">
      <h1 id="resume-title">My Resume</h1>
      <h2>John Kuronya</h2>
      <p>
        I’m a new MEAN-stack web developer with a strong IT operations background. I build accessible,
        well tested Angular front-ends and Node/Express APIs backed by MongoDB. Highlights include
        responsive UIs, CI-ready pipelines, and performance-minded features.
        I have several years of hands-on, personal, and formal classroom related knowledge, I have a strong skill set in identifying,
        maintaining and managing information technology issues. I am thoroughly prepared to meet a majority of the information technology service related issues
        encountered in today’s corporate environment.
      </p>

      <h2>Core Skills:</h2>
      <ul>
        <li>Angular, TypeScript, RxJS</li>
        <li>Node.js, Express, REST</li>
        <li>MongoDB, Mongoose</li>
        <li>Testing (Jest), TDD</li>
        <li>GitHub Actions, CI/CD</li>
        <li>Microsoft and Linux Servers and Desktops</li>
        <li>Microsoft 365, Microsoft Teams</li>
        <li>Cisco Routers and Switches, Firewalls, Wireless</li>
      </ul>

      <h2>Experience:</h2>

<h3>Valley Youth House</h3>
<p><strong>IT Specialist</strong></p>
<p>October 2022 – Present</p>
<p>Bethlehem, Pennsylvania, United States</p>

<h3>Solar Technology, Inc.</h3>
<p><strong>Network Support Specialist</strong></p>
<p>October 2013 – August 2022</p>
<p>Allentown, Pennsylvania</p>
<ul>
  <li>Manage company wide network (internal and remote users).</li>
  <li>Manage and support PCs, notebooks, tablets, and servers.</li>
  <li>Support company Mitel phone system.</li>
  <li>Configure, support, and troubleshoot remote cellular modems.</li>
  <li>Manage and support company software.</li>
  <li>Assist with company website development.</li>
  <li>Conduct presentations and train company employees.</li>
</ul>

<h3>Expert Technology Associates</h3>
<p><strong>Network Engineer</strong></p>
<p>March 2012 – June 2013</p>
<p>Plymouth Meeting, PA</p>
<ul>
  <li>Maintained Multi WAN (ISP) Load Balancing devices.</li>
  <li>Maintained firewall settings and configurations.</li>
  <li>Maintained router and switch configurations.</li>
  <li>Maintained VOIP devices and phones.</li>
  <li>Configured all types of VPNs.</li>
</ul>

<h2>Education:</h2>

<h3>Bellevue University</h3>
<p><strong>Bachelor of Science – Web Development</strong></p>
<p>September 2024 – March 2026</p>

<h3>Northampton Community College</h3>
<p><strong>Associates in Applied Science – Web Development</strong></p>
<p>May 2022 – May 2023</p>

<h3>Network Learning Institute</h3>
<p><strong>Certification – Cisco CCNA and CCNP</strong></p>
<p>2010 – 2011</p>

<h3>Lehigh Carbon Community College</h3>
<p><strong>Associates in Applied Science – Computer Forensics, Network Security</strong></p>
<p>2003 – 2005</p>

      <p class="mt">
        <a href="/John Kuronya Resume.docx"
              download="John Kuronya Resume.docx"
              target="_blank"
              rel="noopener"
              class="btn btn--ghost">Download Resume</a>
      </p>
    </section>
  `,
  styles: [`
    :host { display:block; }
    h1 { margin: 0 0 .5rem; font-size: 1.8rem; }
    h2 { margin: 1.2rem 0 .4rem; font-size: 1.2rem; }
    ul { padding-left: 1.2rem; }
    .btn { display:inline-block; padding:.6rem 1rem; border:1px solid var(--border); border-radius:12px; }
    a[aria-disabled="true"]{ opacity:.6; pointer-events:none; }
    .mt { margin-top: 1rem; }
  `]
})
export class ResumeComponent {}

