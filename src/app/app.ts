import { Component, signal,effect
 } from '@angular/core';
import { RouterModule, Router } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  curretRoute = signal('/');
  constructor(private router: Router){
    effect(() =>{
      this.router.navigate([this.curretRoute()]);
    });
  }
  goTo(route: string) {
    this.curretRoute.set(route);
  }
  
}
