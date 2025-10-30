import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EventsService, EventDto } from '../../services/events.service';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule],
  templateUrl: './event-list.component.html'
})
export class EventListComponent implements OnInit {
  events: EventDto[] = [];
  loading = true;
  error = '';

  constructor(private api: EventsService, private router: Router) {}

  ngOnInit(): void {
    this.api.list().subscribe({
      next: (data) => { this.events = data; this.loading = false; },
      error: () => { this.error = 'Failed to load events'; this.loading = false; }
    });
  }

  view(id: string) { this.router.navigate(['/events', id]); }
  edit(id: string) { this.router.navigate(['/events', id, 'edit']); }
}
