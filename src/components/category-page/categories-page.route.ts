import { Routes } from '@angular/router';
import { CategoryPageComponent } from './category-page.component';

export const categoryPageRoutes: Routes = [
  { path: ':slug', component: CategoryPageComponent }
];
