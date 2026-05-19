import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Api } from '../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

  constructor(private api: Api, private router: Router) {}

  register(form: any) {
    if (form.invalid) {
      alert("გთხოვთ შეავსოთ ყველა ველი სწორად!");
      return;
    }

    console.log("ბექენდზე მიდის სრული ობიექტი:", form.value);

    this.api.register(form.value).subscribe({
      next: (res: any) => {
        alert("რეგისტრაცია წარმატებით დასრულდა! 🎉");
        this.router.navigateByUrl('/login');
      },
      error: (er) => {
        console.error("რეგისტრაციის შეცდომა დეტალურად:", er);
        alert(er.error?.message || er.error || "რეგისტრაცია ვერ მოხერხდა");
      }
    });
  }
}