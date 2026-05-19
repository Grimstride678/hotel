import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Api } from '../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  constructor(private api: Api, private router: Router) {}

  onLogin(form: any) {
    if (form.invalid) {
      alert("გთხოვთ შეავსოთ ველები სწორად!");
      return;
    }

    // ატანს ობიექტს, სადაც არის email და password
    this.api.login(form.value).subscribe({
      next: (res: any) => {
        alert("სისტემაში შესვლა წარმატებით დასრულდა! 🔓");
        
        // თუ ბექენდი აბრუნებს იუზერის მონაცემებს, ვინახავთ string-ად
        if (res && res.user) {
          localStorage.setItem('user', JSON.stringify(res.user));
        } else if (res) {
          // თუ პირდაპირ იუზერის ობიექტი მოდის
          localStorage.setItem('user', JSON.stringify(res));
        }

        // შეგვიძლია ტოკენიც შევინახოთ, თუ ბექენდი აბრუნებს
        if (res.token) {
          localStorage.setItem('token', res.token);
        }

        this.router.navigateByUrl('/home');
      },
      error: (er) => {
        console.error("ლოგინის შეცდომა:", er);
        alert(er.error?.message || er.error || "არასწორი მეილი ან პაროლი!");
      }
    });
  }
}