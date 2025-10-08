import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="nf" aria-labelledby="nf-title">
      <h1 id="nf-title">404 — Page not found</h1>
      <p>The page you’re looking for doesn’t exist or has moved.</p>
      <a routerLink="/home" class="btn">Go to Home</a>
    </section>
  `,
  styles: [`
    :host { display:block; }
    .nf { text-align: center; padding: 2rem 0; }
    .btn { display:inline-block; margin-top:1rem; padding:.6rem 1rem; border:1px solid var(--border); border-radius:12px; }
  `]
})
export class NotFoundComponent {}

