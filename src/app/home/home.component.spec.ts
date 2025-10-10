// src/app/home/home.component.spec.ts
import { Component } from '@angular/core';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router, Routes } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { Location } from '@angular/common';

import { HomeComponent } from './home.component';

@Component({
  selector: 'app-not-found-stub',
  template: '<p>Not Found</p>',
  standalone: true
})
class NotFoundStubComponent {}

const routes: Routes = [
  { path: '404', component: NotFoundStubComponent }
];

describe('HomeComponent (standalone)', () => {
  let fixture: ComponentFixture<HomeComponent>;
  let router: Router;
  let location: Location;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule.withRoutes(routes), HomeComponent, NotFoundStubComponent]
    }).compileComponents();

    router = TestBed.inject(Router);
    location = TestBed.inject(Location);

    await router.navigateByUrl('/');
    fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the hero heading mentioning MEAN stack', () => {
    const h1 = fixture.debugElement.query(By.css('h1'))?.nativeElement as HTMLHeadingElement;
    expect(h1).toBeTruthy();
    expect(h1.textContent?.toLowerCase()).toContain('mean');
    expect(h1.textContent).toMatch(/Building reliable web apps/i);
  });

  it('should navigate to /404 when "View Featured Work" is clicked', async () => {
    // anchor uses routerLink="/404"
    const linkDe = fixture.debugElement.query(By.css('a[routerLink="/404"]'));
    expect(linkDe).toBeTruthy();

    (linkDe.nativeElement as HTMLAnchorElement).click();
    await fixture.whenStable();

    expect(location.path()).toBe('/404');
  });

  it('should have a downloadable resume link that opens in a new tab with noopener', () => {
    // anchor has download attr + target="_blank" + rel="noopener"
    const resumeDe = fixture.debugElement.query(By.css('a[download]'));
    expect(resumeDe).toBeTruthy();

    const a = resumeDe.nativeElement as HTMLAnchorElement;
    expect(a.getAttribute('download')).toBeTruthy();
    expect(a.target).toBe('_blank');
    expect((a.rel || '').toLowerCase()).toContain('noopener');
    // href becomes absolute in tests; just assert it ends with .docx
    expect(decodeURIComponent(a.href).toLowerCase()).toContain('resume.docx');
  });
});

