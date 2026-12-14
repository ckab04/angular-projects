import { Directive, effect, ElementRef, inject, input, OnDestroy, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appFlash]',
  standalone: true,
  host: {
    '[style.transition·]': '"background-color 0.4s ease"',
  },
})
export class AppFlash implements OnDestroy {
  readonly appFlash = input.required<number>();

  private host = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  private timerId: ReturnType<typeof setTimeout> | null = null;
  private previous: number | undefined;

  constructor() {
    effect(() => {
      const current = this.appFlash();
      const prev = this.previous;

      this.previous = current;
      if (prev === undefined || current === prev) {
        return;
      }
      const color = current > prev ? 'green' : 'red';
      this.flash(color);
    });
  }

  private flash(color: 'green' | 'red'): void {
    this.clearTimer();

    this.renderer.setStyle(this.host.nativeElement, 'background-color', color);
    this.timerId = setTimeout(() => {
      this.renderer.removeStyle(this.host.nativeElement, 'background-color');
      this.timerId = null;
    }, 5000);
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }
}
