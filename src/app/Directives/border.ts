import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appBorder]',
})
export class Border {

    constructor(private el: ElementRef) {
       this.el.nativeElement, 'border-radius', '15px';
       this.el.nativeElement, 'box-shadow', '5px 5px 6px rgba(86, 10, 10, 0.85)';
     this.el.nativeElement, 'transition', 'box-shadow 0.3s ease';
    }

    @HostListener('mouseenter')
    onMouseEnter(): void {
      this.el.nativeElement, 'box-shadow', '4px 4px 15px rgba(0,0,0,0.3)';
    }


    @HostListener('mouseleave')
    onMouseLeave(): void {
      this.el.nativeElement, 'box-shadow', '2px 2px 6px rgba(0,0,0,0.1)';
    }

}
