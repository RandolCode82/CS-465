import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Router } from '@angular/router';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrls: ['./trip-card.component.css'],
})
export class TripCardComponent implements OnInit {
  @Input() trip!: Trip;

  constructor(private router: Router) {}

  ngOnInit(): void {
     try {
    console.log("TripCardComponent initialized with trip:", this.trip);
  } catch (err) {
    console.error("TripCardComponent error:", err);
  }

  }

  public editTrip(trip: Trip) {
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }
}
