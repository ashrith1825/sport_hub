import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventsService } from '../../services/events.service';

@Component({ selector: 'app-event-form', standalone: true, imports: [CommonModule, FormsModule, RouterLink, RouterModule], templateUrl: './event-form.component.html' })
export class EventFormComponent implements OnInit {
  isEdit = false;
  id = '';
  model: any = { eventName: '', eventAddress: '', hosters: '', facilities: '', rating: 0, lat: '', lng: '', openingTimes: [] };

  constructor(private route: ActivatedRoute, private api: EventsService, private router: Router) {}

  ngOnInit(): void {
    const eventid = this.route.snapshot.paramMap.get('eventid');
    this.isEdit = !!eventid; this.id = eventid || '';
    if (this.isEdit) {
      this.api.readOne(this.id).subscribe(e => {
        this.model.eventName = e.eventName;
        this.model.eventAddress = e.eventAddress;
        this.model.hosters = e.hosters.join(', ');
        this.model.facilities = e.facilities.join(', ');
        this.model.rating = e.rating || 0;
        this.model.lat = e.coords.coordinates[1];
        this.model.lng = e.coords.coordinates[0];
        this.model.openingTimes = e.openingTimes;
      });
    }
  }

  submit() {
    const payload = {
      eventName: this.model.eventName,
      eventAddress: this.model.eventAddress,
      hosters: this.model.hosters,
      facilities: this.model.facilities,
      rating: this.model.rating,
      lat: this.model.lat,
      lng: this.model.lng,
      openingTimes: this.model.openingTimes || []
    };
    const call = this.isEdit ? this.api.update(this.id, payload) : this.api.create(payload);
    call.subscribe(() => this.router.navigate(['/']));
  }
}
