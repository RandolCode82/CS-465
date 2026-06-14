import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Trip } from '../models/trip';

@Injectable({
    providedIn: 'root',
})

export class TripData {
   private url = 'http://localhost:3000/api/trips';

  constructor(private http: HttpClient) {}

  public getTrips(): Observable<Trip[]> {
    console.log('Inside TripDataService::getTrips');
    return this.http.get<Trip[]>(this.url);
  }

  public getTrip(tripId: string): Observable<Trip> {
    console.log('Inside TripDataService::getTrip');
    return this.http.get<Trip>(`${this.url}/${tripId}`);
  }

  public addTrip(formData: Trip): Observable<Trip> {
    console.log('Inside TripDataService::addTrip');
    return this.http.post<Trip>(this.url, formData);
  }

  public updateTrip(trip: Trip): Observable<Trip> {
    console.log('Inside TripDataService::updateTrip');
    return this.http.put<Trip>(`${this.url}/${trip.code}`, trip);
  }
}