import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Trip } from '../models/trip';
import { AuthService } from '../auth/auth.service';
import { AuthResponse } from '../models/auth-response';
import { User } from '../models/user';

@Injectable({
    providedIn: 'root',
})

export class TripData {
   private apiBase = 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  // Helper to attach JWT
  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // GET all trips (public)
  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(`${this.apiBase}/trips`);
  }

  // GET one trip (public)
  getTrip(code: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.apiBase}/trips/${code}`);
  }

  // POST new trip (protected)
  addTrip(formData: Trip): Observable<Trip> {
    return this.http.post<Trip>(
    `${this.apiBase}/trips`,
      formData,
      { headers: this.getAuthHeaders() }
    );
  }

  // PUT update trip (protected)
  updateTrip(code: string, trip:Trip): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.apiBase}/trips/${code}`,
      trip,
      { headers: this.getAuthHeaders() }
    );
  }

  // Add Login Endpoint
  login(user: User, passwd: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiBase}/login`,
      { email: user.email, passwd: passwd }
    );
  }

  // Add Register Endpoint
  register(user: User, passwd: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiBase}/register`,
      { email: user.email, name: user.name, password: passwd}
    );
  }
}