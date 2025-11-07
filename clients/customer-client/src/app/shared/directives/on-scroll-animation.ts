import { afterNextRender, Directive, ElementRef, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appOnScrollAnimation]',
})
export class OnScrollAnimation implements OnDestroy {
  private observer: IntersectionObserver | undefined;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {
    afterNextRender(() => {
      const options = {
        threshold: 0.2,
      };

      this.observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          this.renderer.addClass(this.el.nativeElement, 'animate-in');
          this.observer?.unobserve(this.el.nativeElement);
        }
      }, options);

      this.observer.observe(this.el.nativeElement);
    });
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
