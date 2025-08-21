import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.component.html',
})
export class CarouselComponent {
  currentIndex = 0;
  intervalId: any;

  slides = [
    { image: 'https://wowslider.com/sliders/demo-77/data1/images/field175959_1920.jpg', title: 'Slide 1' },
    { image: 'https://cssslider.com/sliders/demo-17/data1/images/picjumbo.com_hanv9909.jpg', title: 'Slide 2' },
    { image: 'https://mdbootstrap.com/img/Photos/Slides/img%20(130).jpg', title: 'Slide 3' },
  ];

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  startAutoSlide(): void {
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    }, 3000);
  }

  goTo(i: number): void {
    this.currentIndex = i;
  }
}
