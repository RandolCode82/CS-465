import { Routes } from '@angular/router';
import { AddTrip } from './add-trip/add-trip';
import { TripListingComponent } from './trip-listing/trip-listing.component';
import { EditTripComponent } from './edit-trip/edit-trip';

export const routes: Routes = [
  { path: 'trips', component: TripListingComponent },
  { path: 'add-trip', component: AddTrip },
  { path: 'edit-trip', component: EditTripComponent},
  { path: '', component: TripListingComponent, pathMatch: 'full' },
];