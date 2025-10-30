import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventsService } from '../../services/events.service';

@Component({ selector: 'app-review-form', standalone: true, imports: [CommonModule, FormsModule, RouterLink, RouterModule], templateUrl: './review-form.component.html' })
export class ReviewFormComponent implements OnInit {
  isEdit = false; eventId = ''; reviewId = '';
  model: any = { author: '', rating: 5, reviewText: '' };

  constructor(private route: ActivatedRoute, private api: EventsService, private router: Router) {}

  ngOnInit(): void {
    this.eventId = this.route.snapshot.paramMap.get('eventid')!;
    const rid = this.route.snapshot.paramMap.get('reviewid');
    this.isEdit = !!rid; this.reviewId = rid || '';
    if (this.isEdit) {
      this.api.readReview(this.eventId, this.reviewId).subscribe(r => this.model = r);
    }
  }

  submit() {
    const call = this.isEdit
      ? this.api.updateReview(this.eventId, this.reviewId, this.model)
      : this.api.addReview(this.eventId, this.model);
    call.subscribe(() => this.router.navigate(['/events', this.eventId]));
  }
}
