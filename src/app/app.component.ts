import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <!-- Skip link for keyboard users -->
    <a class="skip-link" href="#main" (click)="focusMain($event)">Skip to content</a>

    <header class="site-header" role="banner">
      <div class="container header-inner">
        <div class="brand">
          <span class="logo" aria-hidden="true">JK</span>
          <div class="brand-text">
            <a routerLink="/home" class="brand-title">John Kuronya</a>
            <span class="brand-subtitle">Web Developer • MEAN Stack</span>
          </div>
        </div>

        <nav class="primary-nav" aria-label="Primary">
          <ul>
            <li>
              <a routerLink="/home" routerLinkActive="is-active" #homeActive="routerLinkActive"
                 [attr.aria-current]="homeActive.isActive ? 'page' : null">
                Home
              </a>
            </li>
            <li>
              <a routerLink="/resume" routerLinkActive="is-active" #resActive="routerLinkActive"
                 [attr.aria-current]="resActive.isActive ? 'page' : null">
                Resume
              </a>
            </li>
            <li>
              <a routerLink="/about" routerLinkActive="is-active" #abtActive="routerLinkActive"
                 [attr.aria-current]="abtActive.isActive ? 'page' : null">
                About
              </a>
            </li>
            <li>
              <a routerLink="/projects" routerLinkActive="is-active" #prjActive="routerLinkActive"
                 [attr.aria-current]="prjActive.isActive ? 'page' : null">
                Projects
              </a>
            </li>
          </ul>
        </nav>

        <!-- Theme toggle (accessible, no images) -->
        <div class="toggles" role="group" aria-label="Display theme">
          <button type="button" class="btn-toggle"
                  (click)="setTheme('dark')" [attr.aria-pressed]="theme==='dark'">Dark</button>
          <button type="button" class="btn-toggle"
                  (click)="setTheme('light')" [attr.aria-pressed]="theme==='light'">Light</button>
        </div>
      </div>
    </header>

    <main id="main" class="site-main" tabindex="-1" #main>
      <div class="container">
        <!-- SR announcement for route changes -->
        <div class="sr-only" aria-live="polite" aria-atomic="true">{{ liveMessage }}</div>
        <router-outlet></router-outlet>
      </div>
    </main>

    <footer class="site-footer" role="contentinfo">
      <div class="container footer-inner">
        <p class="copyright">© {{ year }} John Kuronya</p>
        <nav class="footer-nav" aria-label="Footer">
          <ul>
            <li><a routerLink="/home" routerLinkActive="is-active">Home</a></li>
            <li><a routerLink="/resume" routerLinkActive="is-active">Resume</a></li>
            <li><a routerLink="/about" routerLinkActive="is-active">About</a></li>
            <li><a routerLink="/projects" routerLinkActive="is-active">Projects</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  `,
  styles: [`
    /* Fonts: Inter, Merriweather, Source Code Pro */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Merriweather:wght@700&family=Source+Code+Pro:wght@500&display=swap');

    /* Color tokens (support dark/light via .theme-light on <html>) */
    :root{
      --bg: #0f1221;
      --panel: #161a31;
      --text: #e9ecf8;
      --muted: #a7b0d6;
      --brand: #7c9cff;
      --brand-2:#00d1b2;
      --border: #242a4b;
      --radius: 18px;
      --shadow: 0 10px 30px rgba(0,0,0,.25);
    }
    :root.theme-light {
      --bg: #ffffff; --panel: #f7f8fb; --text: #151826; --muted: #4a4f6a;
      --brand: #243bff; --brand-2: #008c7f; --border: #d9dcee;
    }

    /* Base */
    body, :host {
      color: var(--text);
      background: var(--bg);
      font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
    }
    a { color: var(--text); text-decoration: none; }
    a:hover { color: var(--brand); }

    .container { max-width: 1100px; padding: 0 1rem; margin: 0 auto; }

    /* Header */
    .site-header {
      position: sticky; top: 0; z-index: 30;
      backdrop-filter: saturate(150%) blur(8px);
      background: rgba(15,18,33,0.6);
      border-bottom: 1px solid var(--border);
    }
    .header-inner { display:flex; align-items:center; justify-content:space-between; min-height:72px; gap: 1rem; }

    .brand { display:flex; align-items:center; gap:.8rem; }
    .logo {
      display:inline-grid; place-items:center;
      width: 42px; height: 42px; border-radius: 12px;
      background: linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 100%);
      color:#0f1221; font-weight: 800; letter-spacing:.5px;
    }
    .brand-title { font-family: Merriweather, Georgia, serif; font-weight: 700; }
    .brand-subtitle { font-size: .9rem; color: var(--muted); }

    .primary-nav ul, .footer-nav ul {
      list-style:none; margin:0; padding:0; display:flex; gap: .75rem; flex-wrap: wrap;
    }
    .primary-nav a, .footer-nav a {
      display:inline-block; padding: .55rem .8rem; border-radius: 12px;
      border: 1px solid transparent;
      transition: transform .12s ease, border-color .12s ease, background .12s ease;
    }
    .primary-nav a:hover, .footer-nav a:hover {
      border-color: var(--brand); background: rgba(124,156,255,.12);
      transform: translateY(-1px);
    }
    .is-active { border-color: var(--brand); }

    .toggles { display:flex; gap:.5rem; }
    .btn-toggle {
      padding:.45rem .7rem; border-radius:8px; border:1px solid var(--border);
      background: var(--panel); color: var(--text);
      transition: background .12s ease, transform .12s ease;
    }
    .btn-toggle:hover { transform: translateY(-1px); }
    .btn-toggle[aria-pressed="true"] { outline: 3px solid #ffd166; outline-offset:2px; }

    /* Main */
    .site-main { padding: 2rem 0 3rem; }

    /* Footer */
    .site-footer { border-top: 1px solid var(--border); background: var(--panel); }
    .footer-inner { display:flex; align-items:center; justify-content:space-between; padding: 1rem 0; gap: 1rem; }
    .copyright { margin:0; color: var(--muted); font-size: .95rem; }

    /* Accessibility helpers */
    .skip-link {
      position:absolute; left:-9999px; top:auto; width:1px; height:1px; overflow:hidden;
    }
    .skip-link:focus, .skip-link:focus-visible {
      position: static; width: auto; height: auto; display:inline-block; margin:.5rem; padding:.35rem .6rem;
      border-radius: 8px; background: #fff; color:#111;
    }
    .sr-only {
      position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
    }

    /* Responsive */
    @media (max-width: 720px){
      .footer-inner { flex-direction: column; align-items: flex-start; }
      .brand-subtitle { display:none; }
    }
  `]
})
export class AppComponent {
  @ViewChild('main', { static: true }) mainEl!: ElementRef<HTMLElement>;
  private router = inject(Router);

  year = new Date().getFullYear();
  liveMessage = '';
  theme: 'dark' | 'light' = 'dark';

  ngOnInit() {
    // Move focus to <main> and announce route changes for SR users
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
      // Focus main
      this.mainEl?.nativeElement.focus();

      // Announce page change (route URL as a simple fallback)
      const current = (this.router as any).url as string;
      this.liveMessage = `Navigated to ${current === '/' ? 'Home' : current.replace('/', '')}`;
    });

    // Apply saved theme
    const saved = localStorage.getItem('theme');
    if (saved === 'light') this.setTheme('light');
  }

  focusMain(event: Event) {
    event.preventDefault();
    this.mainEl?.nativeElement.focus();
  }

  setTheme(next: 'dark' | 'light') {
    this.theme = next;
    const root = document.documentElement;
    root.classList.toggle('theme-light', next === 'light');
    localStorage.setItem('theme', next);
  }
}
