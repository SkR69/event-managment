import { Component, Input, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-stat-counter',
  standalone: true,
  template: `
    <div class="text-center" #counterEl>
      <div class="stat-num" [class.orange]="isOrange">{{ displayValue }}{{ suffix }}</div>
      <div class="stat-lbl">{{ label }}</div>
    </div>
  `,
})
export class StatCounterComponent implements AfterViewInit, OnDestroy {
  @Input({ required: true }) value!: number;
  @Input() suffix = '';
  @Input({ required: true }) label!: string;
  @Input() isOrange = false;
  @ViewChild('counterEl') counterEl!: ElementRef;
  displayValue = 0;
  private observer?: IntersectionObserver;
  private animated = false;

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting && !this.animated) { this.animated = true; this.animate(); }});
    }, { threshold: 0.3 });
    this.observer.observe(this.counterEl.nativeElement);
  }

  private animate(): void {
    const duration = 1600; const start = performance.now(); const target = this.value;
    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      this.displayValue = Math.round(p * target);
      if (p < 1) requestAnimationFrame(step); else this.displayValue = target;
    };
    requestAnimationFrame(step);
  }

  ngOnDestroy(): void { this.observer?.disconnect(); }
}
