import { Component, OnInit } from '@angular/core';
import { Api } from '../services/api'; // შემოგვაქვს შენი აპი სერვისი
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './error.html',
  styleUrl: './error.scss'
})
export class ErrorComponent implements OnInit {
  bookingData: any = null;

  constructor(private api: Api) { }

  ngOnInit(): void {
    // აპი სერვისიდან ვიღებთ შენახულ მონაცემს
    this.bookingData = this.api.getCurrentBooking();
  }
}