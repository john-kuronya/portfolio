import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section aria-labelledby="about-title">
      <h1 id="about-title">About Me</h1>
      <p>
        I moved from enterprise IT into full-stack development because I love turning real business problems into simple, reliable software solutions. Years in operations taught me how much uptime, security, and clarity matter when people depend on your systems. Now I bring that reliability mindset to my work pairing thoughtful UI/UX with maintainable, well tested code. I’m comfortable across the stack; building responsive front ends with Angular and TypeScript, designing clean APIs with Node.js, and working with databases and cloud services to ship features that scale.</p>

      <p>
        I work best in cross-functional teams where designers, developers, and stakeholders have a shared vocabulary and a clear definition of “done.” I keep communication straightforward, look for trade-offs early, and use sketches, quick prototypes, and data to align decisions. My ops background shows up in the details, meaningful logs, sensible metrics, error handling that fails gracefully, and guardrails that protect customers without slowing delivery.</p>

      <p>
        I care about clean architecture, accessibility, and developer experience. That means modular components, predictable data flow, and code that’s easy to read the day after a deadline. My goal on every project is the same; reduce complexity for users and for the team maintaining the product.
      </p>

      <h2>My Philosophy</h2>
      <p>
        I like to ship small changes, test them early, and see how they behave in the real world. That keeps problems tiny and easy to fix. I watch the basics, speed, errors, and what people actually click, so decisions aren’t guesses. If the data says we missed, we adjust and try again. Simple, steady progress beats big, risky releases.</p>

      <p>
       I lean on TypeScript to catch issues in my code before it is run, keep state predictable so the code is easy to follow, and set clear performance goals because speed is a feature. Reliability isn’t an afterthought; helpful logs, sensible alerts, and clear error messages make fixes fast. Documentation is part of the product, short guides, readable decisions, and smooth onboarding. CI/CD, automated tests, and code reviews are the quiet safety gear that lets us move fast. If something’s painful, I automate it. If something’s unclear, I talk to users and measure it, then make the next small, safe improvement.
      </p>
    </section>
  `,
  styles: [`
    :host { display:block; }
    h1 { margin: 0 0 .6rem; font-size: 1.8rem; }
    h2 { margin: 1.2rem 0 .4rem; font-size: 1.2rem; }
    p { line-height: 1.8; }
  `]
})
export class AboutComponent {}

