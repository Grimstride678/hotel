import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'; 
import { Api } from '../services/api';
import { Room } from '../models/hotel';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './booking.html',
  styleUrl: './booking.scss',
})
export class Booking implements OnInit {
  room: Room = new Room();
  roomId: number = 0;
  
  defaultName: string = '';
  defaultPhone: string = '';

  todayDate: string = new Date().toISOString().split('T')[0];
  minCheckOutDate: string = this.todayDate;

  existingBookingId: string | null = null;

  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    private cdr: ChangeDetectorRef, 
    private api: Api
  ) {
    this.route.queryParams.subscribe(data => {
      this.roomId = data['id'];
    });
  }

  ngOnInit() {
    this.existingBookingId = localStorage.getItem("bookingId");

    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        if (user.firstName || user.lastName) {
          this.defaultName = `${user.firstName || ''} ${user.lastName || ''}`.trim();
        }
        this.defaultPhone = user.phoneNumber || '';
      } catch (e) {
        console.error("localStorage-დან იუზერის წაკითხვის შეცდომა:", e);
      }
    }

    this.api.getRoomById(this.roomId).subscribe({
      next: (res: any) => {
        this.room = res;
        this.cdr.detectChanges();
      },
      error: (er) => alert(er.message)
    });
  }

  book(form: any) {
    if (form.invalid) {
      alert("გთხოვთ შეავსოთ ყველა ველი სწორად!");
      return;
    }

    const checkIn = new Date(form.value.checkInDate).toISOString();
    const checkOut = new Date(form.value.checkOutDate).toISOString();

    let roomPrice = 100;
    if (this.room && this.room.pricePerNight) {
      const parsed = parseInt(this.room.pricePerNight.toString(), 10);
      if (!isNaN(parsed) && parsed > 0) {
        roomPrice = parsed;
      }
    }

    let obj = {
       roomID: Number(this.roomId), 
       totalPrice: roomPrice,  
       isConfirmed: true,
       customerName: form.value.customerName,
       customerId: form.value.customerId,
       customerPhone: form.value.customerPhone,
       checkInDate: checkIn,   
       checkOutDate: checkOut  
    };

    this.api.bookRoom(obj).subscribe({
        next: (resp: any) => {
            alert(resp);
            const extractedId = resp.split(" ")[5];
            localStorage.setItem("bookingId", extractedId);
            this.existingBookingId = extractedId;

            let finalBookingData = {
              bookingId: extractedId,
              roomInfo: this.room,
              customerInfo: obj
            };

            this.api.setCurrentBooking(finalBookingData);
            this.router.navigateByUrl('/error');
        },
        error: er => {
            console.error("ბექენდის ერორის დეტალები:", er);
            alert(er.error?.message || er.error || "მოთხოვნა უარყოფილია");
        }
    });
  }

  // აი ეს ფუნქცია აკლდა ან არასწორ ადგილას იჯდა!
  cancelBooking() {
    if (!this.existingBookingId) {
      alert("აქტიური ჯავშანი არ მოიძებნა!");
      return;
    }

    if (confirm("დარწმუნებული ხართ, რომ გსურთ ჯავშნის გაუქმება?")) {
      this.api.deleteBooking(Number(this.existingBookingId)).subscribe({
        next: (res) => {
          alert("ჯავშანი წარმატებით გაუქმდა! 🗑️");
          localStorage.removeItem("bookingId");
          this.existingBookingId = null;
          this.router.navigateByUrl('/home');
        },
        error: (er) => {
          console.error("წაშლის შეცდომა:", er);
          alert(er.error?.message || er.error || "ჯავშნის გაუქმება ვერ მოხერხდა");
        }
      });
    }
  }

  // აი ესეც!
  onCheckInChange(event: any) {
    const selectedCheckIn = event.target.value;
    if (selectedCheckIn) {
      this.minCheckOutDate = selectedCheckIn;
    }
  }
}