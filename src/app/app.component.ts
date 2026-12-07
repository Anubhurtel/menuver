// import { Component } from '@angular/core';
// @Component({ selector: 'app-root', templateUrl: './app.component.html', styleUrls: ['./app.component.scss'] })
// export class AppComponent {
//       loading = false;
//         ngOnInit(): void {
//     setTimeout(() => {
//       this.loading = false;
//     }, 1500);
//   }
// }
import { Component, OnInit } from '@angular/core';
import { PrimeNGConfig } from 'primeng/api';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  loading = false;

  constructor(private primengConfig: PrimeNGConfig) {}

  ngOnInit(): void {
    this.primengConfig.ripple = true;   // enables pRipple across the app

    setTimeout(() => {
      this.loading = false;
    }, 1500);
  }
}