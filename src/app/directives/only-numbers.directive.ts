import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[onlyNumbers]'
})
export class OnlyNumbersDirective {

  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent) {
    const allowed = /[0-9]/;

    if (!allowed.test(event.key)) {
      event.preventDefault();
    }
  }
}