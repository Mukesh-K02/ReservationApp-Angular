import { Component,OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReservationService } from '../reservation/reservation.service';
import {Router, ActivatedRoute} from '@angular/router';
import { Reservation } from '../models/reservation';

@Component({
  selector: 'app-reservation-form',
  standalone: false,
  templateUrl: './reservation-form.component.html',
  styleUrl: './reservation-form.component.css'
})
export class ReservationFormComponent implements OnInit {
  //object to hold form data
  reservationForm: FormGroup = new FormGroup({});
 
  constructor(private formBuilder: FormBuilder,
              private reservationService: ReservationService,
              //injecting router to handle navigation
              private router: Router,
              // injecting activated route to get route parameters for edit functionality
              private route: ActivatedRoute) {}
  
  ngOnInit(): void 
  {
      this.reservationForm = this.formBuilder.group({
        guestName: ['', Validators.required],
        guestEmail: ['', [Validators.required, Validators.email]],
        checkInDate: ['', Validators.required],
        checkOutDate: ['', Validators.required],
        roomNumber: ['', Validators.required]
      });
      //check if there is an id parameter and initialize form with reservation data for edit functionality
      let id = this.route.snapshot.paramMap.get('id');
      
      //subscribing to the get method for fetching the return Reservation value
      if(id){
      this.reservationService.getReservationById(id).subscribe(reservation => {
        if(reservation){
          this.reservationForm.patchValue(reservation);
        }
      });
      }
  }
  //method to handle form submission
  onSubmit() {
    if (this.reservationForm.valid) {
      const newReservation = this.reservationForm.value;
      let id = this.route.snapshot.paramMap.get('id');
      if (id) {
        // subscribing to the observable for a void return type
        this.reservationService.updateReservation(id, newReservation).subscribe();
      }
      else{
        // subscribing to the observable for a void return type and capturing msg on console
        this.reservationService.createReservation(newReservation).subscribe(() => {
          console.log("Reservation Created!");
        });
      }
      this.router.navigate(['/list']);
    }
  }
}
