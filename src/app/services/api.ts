import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {

  private currentBooking: any = null;

  constructor(private http: HttpClient) {}


  setCurrentBooking(data: any) {
    this.currentBooking = data;
  }

  getCurrentBooking() {
    return this.currentBooking;
  }

  // ახალი, სასტუმროს სვაგერის ავტორიზაციის API მოთხოვნები
  login(user: any) {
    return this.http.post("https://hotelbooking.stepprojects.ge/api/Users/login", user);
  }

  register(user: any) {
  return this.http.post('https://hotelbooking.stepprojects.ge/api/Users/Register', user, { responseType: 'text' });
}

  // სასტუმროების და ოთახების API მოთხოვნები (ესენი ისედაც სწორი იყო)
  getAll() {
    return this.http.get("https://hotelbooking.stepprojects.ge/api/Hotels/GetAll");
  }

  getHotelById(id: number) {
    return this.http.get(`https://hotelbooking.stepprojects.ge/api/Hotels/GetHotel/${id}`);
  }

  getRoomById(id: number) {
    return this.http.get(`https://hotelbooking.stepprojects.ge/api/Rooms/GetRoom/${id}`);
  }

  bookRoom(room: any) {
    return this.http.post("https://hotelbooking.stepprojects.ge/api/Booking", room, { responseType: 'text' });
  }
  deleteBooking(id: number) {
  return this.http.delete(`https://hotelbooking.stepprojects.ge/api/Booking/${id}`, { responseType: 'text' });
}
}