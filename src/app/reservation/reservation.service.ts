import { Injectable } from '@angular/core';
import {Reservation} from '../models/reservation';
//import HttpClient and Observable in service
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class ReservationService {
  //registering the api from where the data fetched
  private apiUrl = "http://localhost:3001"
  //array to hold reservations
  private reservations: Reservation[] = [];
  //dependency injection for HttpClient
  constructor(private http: HttpClient){}
  //using Observable as return type
  getReservations(): Observable<Reservation[]> {
    //fetching the Reservations by sending the request to the api
    return this.http.get<Reservation[]>(this.apiUrl + "/reservations");
  }
  //method to get reservation by id
  getReservationById(id: string): Observable<Reservation>{
    return this.http.get<Reservation>(this.apiUrl + "/reservation/"+id);
  }
  //defining the return type as void
  createReservation(reservation: Reservation): Observable<void> {
    return this.http.post<void>(this.apiUrl + "/reservation", reservation);
  }
  deleteReservation(id: string): Observable<void> {
      return this.http.delete<void>(this.apiUrl + "/reservation/"+id);
  }
  updateReservation(id:string, updatedReservation: Reservation): Observable<void> {
    return this.http.put<void>(this.apiUrl + "/reservation/"+id, updatedReservation);
  }
}

