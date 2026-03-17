import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have 4 technologies', () => {
    expect(component.technologies.length).toBe(4);
  });

  it('should have 8 features', () => {
    expect(component.features.length).toBe(8);
  });

  it('should render about hero section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.about-hero h1')?.textContent).toContain('About This Project');
  });

  it('should render technology stack', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const techCards = compiled.querySelectorAll('.tech-card');
    expect(techCards.length).toBe(4);
  });

  it('should render features list', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const featureItems = compiled.querySelectorAll('.feature-item');
    expect(featureItems.length).toBe(8);
  });

  it('should have external links with proper attributes', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const externalLinks = compiled.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    });
  });
});