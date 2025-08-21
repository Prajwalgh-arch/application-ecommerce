import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [RouterLink, CommonModule, RouterModule],
  templateUrl: './breadcrumb.component.html'
})
export class BreadcrumbComponent implements OnInit {
  breadcrumbs: Array<{ label: string; url: string }> = [];
  currentUrl: string = '';

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
 
    this.currentUrl = this.router.url;
    this.initializeBreadcrumbs();


    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.currentUrl = this.router.url;
        this.initializeBreadcrumbs();
      });
  }

  private initializeBreadcrumbs(): void {
    const hideForRoutes = ['/signup', '/wishlist', '/logout','/login'];
    if (hideForRoutes.includes(this.currentUrl)) {
      this.breadcrumbs = [];
      return;
    }

    const rootSnapshot = this.router.routerState.snapshot.root;
    this.breadcrumbs = this.buildBreadcrumbsFromSnapshot(rootSnapshot);
  }
  private buildBreadcrumbsFromSnapshot(
    route: ActivatedRoute['snapshot'],
    url: string = '',
    breadcrumbs: Array<{ label: string; url: string }> = []
  ): Array<{ label: string; url: string }> {
    if (breadcrumbs.length === 0) {
      breadcrumbs.push({ label: 'Home', url: '/home' });
    }
  
    const routeURL = route.url.map(segment => segment.path).join('/');
    const nextUrl = routeURL ? `${url}/${routeURL}` : url;
  
    let label: string | undefined;
  
    if (route.data['breadcrumb']) {
   
      label = route.data['breadcrumb'];
    } else if (route.paramMap && route.paramMap.has('slug')) {

      const slug = route.paramMap.get('slug')!;
      label = this.slugToLabel(slug);
    }
  
    if (label) {
      breadcrumbs.push({ label, url: nextUrl });
    }
  
    for (const child of route.children) {
      this.buildBreadcrumbsFromSnapshot(child, nextUrl, breadcrumbs);
    }
  
    return breadcrumbs;
  }
  
  private slugToLabel(slug: string): string {
    return slug
      .replace(/-/g, ' ')             
      .replace(/\b\w/g, char => char.toUpperCase());
  }
}







