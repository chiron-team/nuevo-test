import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  technologies = [
    {
      name: 'Angular',
      version: '17.x',
      description: 'Modern web framework for building scalable applications',
      website: 'https://angular.io'
    },
    {
      name: 'TypeScript',
      version: '5.x',
      description: 'Typed superset of JavaScript that compiles to plain JavaScript',
      website: 'https://www.typescriptlang.org'
    },
    {
      name: 'Node.js',
      version: '18+',
      description: 'JavaScript runtime built on Chrome\'s V8 JavaScript engine',
      website: 'https://nodejs.org'
    },
    {
      name: 'CSS',
      version: '3',
      description: 'Styling language for describing the presentation of documents',
      website: 'https://developer.mozilla.org/en-US/docs/Web/CSS'
    }
  ];

  features = [
    'Standalone Angular components',
    'Modern TypeScript configuration',
    'ESLint and Prettier setup',
    'Responsive CSS design',
    'Unit testing with Jasmine & Karma',
    'Production-ready build configuration',
    'Hot module replacement in development',
    'Optimized bundle splitting'
  ];
}