import { Routes } from '@angular/router';
import { Home } from './home/home';
import { authGuard } from './guards/auth-guard'; // აი აქ შემოტანილია გარდი

export const routes: Routes = [
  {
    path : "",
    redirectTo : "home",
    pathMatch : "full"
  },
  {
    path : "login",
    loadComponent : () => import('./login/login').then(m => m.Login)
  },
  {
    path : "register",
    loadComponent : () => import('./register/register').then(m => m.Register)
  },
  {
    path : "home",
    loadComponent : () => import('./home/home').then(m => m.Home)
  },
  {
    path : "hotel",
    loadComponent : () => import('./hotel/hotel').then(m => m.Hotel)
  },
  {
    path : "room",
    loadComponent : () => import('./rooms/rooms').then(m => m.Rooms)
  },
  {
    path : "bookedRoom",
    loadComponent : () => import('./booked-rooms/booked-rooms').then(m => m.BookedRooms),
    canActivate : [authGuard] // ახლა ეს გვერდი დაცულია!
  },
  {
    path : "booking",
    loadComponent : () => import('./booking/booking').then(m => m.Booking),
    canActivate : [authGuard] // დაჯავშნის გვერდიც დაცულია!
  },
  {
    path : "error",
    loadComponent : () => import('./error/error').then(m => m.ErrorComponent)
  },
  {
    path : "**",
    loadComponent : () => import('./error/error').then(m => m.ErrorComponent)
  }
];