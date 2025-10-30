import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white border-b mb-6">
      <div class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <a routerLink="/" class="text-xl font-bold">SportSphere</a>
        <nav class="text-sm text-gray-600"><a routerLink="/" class="hover:text-black">Events</a></nav>
      </div>
    </header>
    <main class="px-4">
      <router-outlet></router-outlet>
    </main>
  </div>
  `,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'sportsphere-ui';
}
