import {Directive, ElementRef, Input, OnDestroy, OnInit, Renderer2} from '@angular/core';
import {AbstractControl, FormControl} from "@angular/forms";
import {Subject} from "rxjs";
declare var $: any;

@Directive({
  selector: '[yzFormValidator]'
})
export class YzFormValidatorDirective implements  OnInit, OnDestroy{

  @Input('yzFormValidator') control: AbstractControl;

  readonly ngOnDestroy$ = new Subject<void>();

  constructor(private elementRef: ElementRef, private renderer: Renderer2) {
  }

  ngOnInit() {
    this.control = this.control as FormControl;

    this.control && this.control.statusChanges.subscribe((status) => {
      this.updateStyles();
    });
  }

  updateStyles() {
    this.renderer.removeClass(this.elementRef.nativeElement, 'is-valid');
    this.renderer.removeClass(this.elementRef.nativeElement, 'is-invalid');
    if (this.control.dirty || this.control.touched) {
      if (this.control.valid) {
        this.renderer.addClass(this.elementRef.nativeElement, 'is-valid');
      } else if (this.control.invalid) {
        this.renderer.addClass(this.elementRef.nativeElement, 'is-invalid');
        this.showErrorMessage();
        setTimeout(() => {
          this.hideErrorMessage();
        },1000);
      }
    }
  }

  showErrorMessage() {
    const errorMap: { [key: string]: string } = {
      required: '此字段不允许为空',
      minlength: '最小长度为6个字符',
      maxlength: '最大长度为20个字符',
    };
    const errorKeys = Object.keys(this.control.errors || {});
    if (errorKeys.length > 0) {
      const firstErrorKey = errorKeys[0];
      const errorMessage = errorMap[firstErrorKey] || '无效的值。';
      this.setBootstrapTooltip(errorMessage);
    }
  }

  private setBootstrapTooltip(errorMessage: string) {
    this.elementRef.nativeElement.setAttribute('data-toggle', 'tooltip');
    this.elementRef.nativeElement.setAttribute('title', errorMessage);
    $(this.elementRef.nativeElement).tooltip('show');
  }

  ngOnDestroy() {
    this.hideErrorMessage();
    this.ngOnDestroy$.next();
    this.ngOnDestroy$.complete();
  }

  hideErrorMessage() {
    $(this.elementRef.nativeElement).tooltip('dispose');
  }

}
