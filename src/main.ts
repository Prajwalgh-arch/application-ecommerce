import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from '../src/app/app.component';// Correct path to your AppComponent
import { provideRouter } from '@angular/router';
import { routes } from '../src/app/app.routes'; // Correct path to your routes

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
});
