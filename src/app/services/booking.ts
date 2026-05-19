import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  // აქ შეინახება ყველა ჯავშანი მასივის სახით
  private bookingsList: any[] = [];

  constructor() { }

  // ფუნქცია ახალი ჯავშნის დასამატებლად
  addBooking(data: any) {
    this.bookingsList.push(data);
  }

  // ფუნქცია ყველა ჯავშნის ამოსაღებად
  getBookings() {
    return this.bookingsList;
  }
}