import { Component, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EventDto, EventsService } from '../../services/events.service';

declare const L: any;

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './event-detail.component.html'
})
export class EventDetailComponent implements AfterViewInit {
  event?: EventDto;
  loading = true;
  error = '';

  constructor(private route: ActivatedRoute, private api: EventsService, private router: Router) {}

  ngAfterViewInit(): void {
    const id = this.route.snapshot.paramMap.get('eventid')!;
    this.api.readOne(id).subscribe({
      next: (e) => {
        this.event = e; this.loading = false;
        setTimeout(() => this.initMap(), 0);
      },
      error: () => { this.error = 'Failed to load event'; this.loading = false; }
    });
  }

  initMap() {
    if (!this.event) return;
    const [lng, lat] = this.event.coords.coordinates;
    const map = L.map('map').setView([lat, lng], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
    L.marker([lat, lng]).addTo(map).bindPopup(this.event.eventName).openPopup();
  }

  addReview() { this.router.navigate(['/events', this.event!._id, 'reviews', 'add']); }
  editReview(reviewId: string) { this.router.navigate(['/events', this.event!._id, 'reviews', reviewId, 'edit']); }
}
