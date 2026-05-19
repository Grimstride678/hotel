import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../services/api';
import { Hotelobj } from '../models/hotel';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hotel',
  imports: [RouterModule],
  templateUrl: './hotel.html',
  styleUrl: './hotel.scss',
})
export class Hotel {

  constructor(private api : Api, private cdr : ChangeDetectorRef){
     
  }

  ngOnInit(){
      this.api.getAll().subscribe({
        next : (res : any) => {
            console.log(res);
            this.hotelArr = res;
            this.cdr.detectChanges();
        },
        error : (er) => console.log(er)
      })
  }


  hotelArr : Hotelobj[] = []

}
