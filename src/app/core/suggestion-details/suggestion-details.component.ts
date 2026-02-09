import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent {
  constructor(private ar : ActivatedRoute , private Ro:Router){
    
  }

   ngOnInit(): void {
    // const id = this.ar.snapshot.params['id'];
    // console.log(id);
    // this.Ro.navigate(['/listsugg']);
    this.ar.params.subscribe(params =>{
      const id = params['id'];
      console.log(id);
    })
    
   }


}
