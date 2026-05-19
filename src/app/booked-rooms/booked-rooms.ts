import { Component } from '@angular/core';

@Component({
  selector: 'app-booked-rooms',
  imports: [],
  templateUrl: './booked-rooms.html',
  styleUrl: './booked-rooms.scss',
})
export class BookedRooms {
  ngOnInit(){

    console.log(localStorage.getItem("bookingId"));
    this.bookid = localStorage.getItem("bookingId") || ""
  
  }

  bookid = ""
}
