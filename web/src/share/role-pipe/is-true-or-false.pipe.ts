import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'isTrueOrFalse'
})
export class IsTrueOrFalsePipe implements PipeTransform {

  constructor(private sanitizer: DomSanitizer) {
  }

  transform(value: boolean, tips = {true: '是', false: '否'} as {true: string, false: string}): SafeHtml {
    let textStyle = '';
    let text = '';

    if(value) {
      textStyle = 'badge badge-success   mt-1';
      text = tips.true;
    } else {
      textStyle = 'badge badge-danger  mt-1';
      text = tips.false;
    }

    const html = `<span class='badge mt-1 badge-${textStyle}'>${text}</span>`;
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

}
