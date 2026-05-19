import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Api } from '../services/api';
import { Hotelobj } from '../models/hotel';

@Component({
  selector: 'app-rooms',
  imports: [RouterModule],
  templateUrl: './rooms.html',
  styleUrl: './rooms.scss',
})
export class Rooms {
     constructor(private router : ActivatedRoute, private api : Api, private cdr : ChangeDetectorRef){
         this.router.queryParams.subscribe(data => {
              this.selectedId = data['id']
         })
     }

     ngOnInit(){
      console.log(this.selectedId);
      this.api.getHotelById(this.selectedId).subscribe({
         next : (res : any) => {
             console.log(res);
             this.hotel = res;
             this.cdr.detectChanges();
         },
         error : (er) => alert(er.message)
      })

      
     }

     hotel : Hotelobj = new Hotelobj();

     selectedId : number = 0;


}
