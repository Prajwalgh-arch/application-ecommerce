

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';


import { BreadcrumbComponent } from '../breadcrumb/breadcrumb.component';
import { HeaderComponent } from '../header/header.component';
@Component({
  selector: 'app-plain-layout',
  standalone: true,
  imports: [RouterOutlet, BreadcrumbComponent,HeaderComponent,],
  template: `
  
 
   <app-header></app-header>

   <div class="mt-14 px-4 ml-[150px]">
  <app-breadcrumb></app-breadcrumb>
</div>


<router-outlet></router-outlet>


   
  `
})
export class PlainLayoutComponent {}




