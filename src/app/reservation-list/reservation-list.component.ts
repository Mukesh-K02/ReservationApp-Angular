import { Component } from '@angular/core';
import {OnInit} from '@angular/core';
import { ReservationService } from '../reservation/reservation.service';
import { Reservation } from '../models/reservation';

@Component({
  selector: 'app-reservation-list',
  standalone: false,
  templateUrl: './reservation-list.component.html',
  styleUrl: './reservation-list.component.css'
})
export class ReservationListComponent implements OnInit {
  //array to hold reservations
  reservations: Reservation[] = [];
  // initialize reservation service
  constructor(private reservationService: ReservationService) { }
  /*
   * ngOnInit lifecycle hook to get reservations from reservation service
   * on the initialization of the component and assign it to the reservations array
   */

  ngOnInit(): void {
    //fetching the reservations by subscribing to the request
    this.reservationService.getReservations().subscribe(reservations => {
      this.reservations = reservations
    });
  }

  // method to delete a reservation by id using reservation service
  deleteReservation(id: string): void {
    this.reservationService.deleteReservation(id).subscribe(() => {
      console.log("Delete req processed");
    });
  }

}
