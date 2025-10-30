import { Routes } from '@angular/router';
import { EventListComponent } from './components/event-list/event-list.component';
import { EventFormComponent } from './components/event-form/event-form.component';
import { EventDetailComponent } from './components/event-detail/event-detail.component';
import { ReviewFormComponent } from './components/review-form/review-form.component';

export const routes: Routes = [
	{ path: '', component: EventListComponent },
	{ path: 'events/add', component: EventFormComponent },
	{ path: 'events/:eventid', component: EventDetailComponent },
	{ path: 'events/:eventid/edit', component: EventFormComponent },
	{ path: 'events/:eventid/reviews/add', component: ReviewFormComponent },
	{ path: 'events/:eventid/reviews/:reviewid/edit', component: ReviewFormComponent },
];
