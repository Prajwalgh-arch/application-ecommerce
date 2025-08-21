
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private reviewAddedSource = new Subject<number>();
  reviewAdded$ = this.reviewAddedSource.asObservable();

  notifyReviewAdded(productId: number) {
    this.reviewAddedSource.next(productId);
  }
}
