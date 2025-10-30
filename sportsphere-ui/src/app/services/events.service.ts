import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Review { _id?: string; author: string; rating: number; reviewText: string; createdOn?: string }
export interface OpeningTime { days: string; opening?: string; closing?: string; closed?: boolean }
export interface EventDto {
  _id?: string;
  eventName: string;
  eventAddress: string;
  hosters: string[];
  facilities: string[];
  rating?: number;
  coords: { type: 'Point'; coordinates: [number, number] };
  openingTimes: OpeningTime[];
  reviews: Review[];
}

@Injectable({ providedIn: 'root' })
export class EventsService {
  private base = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  list(): Observable<EventDto[]> { return this.http.get<EventDto[]>(`${this.base}/events`); }
  readOne(id: string): Observable<EventDto> { return this.http.get<EventDto>(`${this.base}/events/${id}`); }
  create(payload: any): Observable<EventDto> { return this.http.post<EventDto>(`${this.base}/events`, payload); }
  update(id: string, payload: any): Observable<EventDto> { return this.http.put<EventDto>(`${this.base}/events/${id}`, payload); }
  delete(id: string): Observable<void> { return this.http.delete<void>(`${this.base}/events/${id}`); }

  addReview(eventId: string, payload: any): Observable<Review> { return this.http.post<Review>(`${this.base}/events/${eventId}/reviews`, payload); }
  readReview(eventId: string, reviewId: string): Observable<Review> { return this.http.get<Review>(`${this.base}/events/${eventId}/reviews/${reviewId}`); }
  updateReview(eventId: string, reviewId: string, payload: any): Observable<Review> { return this.http.put<Review>(`${this.base}/events/${eventId}/reviews/${reviewId}`, payload); }
  deleteReview(eventId: string, reviewId: string): Observable<void> { return this.http.delete<void>(`${this.base}/events/${eventId}/reviews/${reviewId}`); }
}
