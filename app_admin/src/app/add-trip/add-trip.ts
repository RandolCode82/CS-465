import { Component, OnInit } from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule, FormGroup, Validators, FormBuilder} from '@angular/forms';

import {Router} from '@angular/router';
import {TripData} from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-trip.html',
  styleUrls: ['./add-trip.css'],
})
export class AddTrip implements OnInit {
  addForm!: FormGroup;
  submitted = false;

  constructor(private formBuilder: FormBuilder, 
              private router: Router, 
              private tripData: TripData) {}


  ngOnInit() {
    this.addForm = this.formBuilder.group({
      _id: [],
      code: ['', Validators.required],
      name: ['', Validators.required],
      description: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required]
    });
  }

  get f() {
    return this.addForm.controls;
  }
  
  public onSubmit() {
    this.submitted = true;
    if (this.addForm.valid) {
      const result: any = this.tripData.addTrip(this.addForm.value);
      // If addTrip returns an Observable, subscribe to it. Otherwise assume it performs navigation-suitable action synchronously.
      if (result && typeof result.subscribe === 'function') {
        result.subscribe({
          next: (data: any) => {
            console.log(data);
            this.router.navigate(['/trips']);
          },
          error: (error: any) => {
            console.log('Error:' + error);
          }
        });
      } else {
        // non-observable return: proceed to navigate
        this.router.navigate(['/trips']);
      }
    }
  }
}
