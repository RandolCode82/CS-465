import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { AuthService } from '../auth/auth.service';
@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.component.html',
  styleUrls: ['./trip-listing.component.css'],
  
})

export class TripListingComponent implements OnInit {
  trips!: Trip[];
  message: string = '';

  constructor(private tripData: TripData, private router: Router, private cdr: ChangeDetectorRef, public authService: AuthService) {
    console.log('trip-listing constructor called');
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  private getStuff(): void {
    this.tripData.getTrips().subscribe({
      next: (value: any) => {
        this.trips = value;

        this.cdr.detectChanges();
        if(value.length > 0)
        {
          this.message = 'There are ' + value.length + ' trips available';
        }
        else        {
          this.message = 'There were no trips available';
        }
        console.log('Trips', this.trips);
        console.log('One Trip:', value[0]);
      },
      error: (error: any) => {
        console.error('API ERROR: ' + error);
        console.error('Full error object:', JSON.stringify(error, null, 2));
      }
    });
  }

  ngOnInit(): void {
    console.log('ngOnInit');
    this.getStuff();
  }
}
