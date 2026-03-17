import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  features = [
    {
      title: 'Angular 17',
      description: 'Latest Angular framework with standalone components and modern features.',
      icon: '🚀'
    },
    {
      title: 'TypeScript',
      description: 'Type-safe development with excellent tooling and IDE support.',
      icon: '📝'
    },
    {
      title: 'Modern CSS',
      description: 'Clean, responsive styling with CSS custom properties and flexbox.',
      icon: '🎨'
    },
    {
      title: 'Testing Ready',
      description: 'Configured with Jasmine and Karma for unit testing.',
      icon: '🧪'
    },
    {
      title: 'Linting & Formatting',
      description: 'ESLint and Prettier configured for consistent code quality.',
      icon: '✨'
    },
    {
      title: 'Production Ready',
      description: 'Optimized build configuration for production deployment.',
      icon: '🏭'
    }
  ];
}