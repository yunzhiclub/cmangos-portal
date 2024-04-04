import {Directive, ElementRef, HostListener, Input, OnDestroy, OnInit, Renderer2} from '@angular/core';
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

  @HostListener('mouseenter') onMouseEnter() {
    console.log(this.control);
    if (this.control.status === "INVALID") {
      this.showErrorMessage();
    }
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.hideErrorMessage();
  }

  updateStyles() {
    this.renderer.removeClass(this.elementRef.nativeElement, 'is-valid');
    this.renderer.removeClass(this.elementRef.nativeElement, 'is-invalid');
    if (this.control.dirty || this.control.touched) {
      if (this.control.valid) {
        this.renderer.removeAttribute(this.elementRef.nativeElement, 'data-original-title');
        this.renderer.removeAttribute(this.elementRef.nativeElement, 'data-toggle');
        this.renderer.removeAttribute(this.elementRef.nativeElement, 'title');
        this.renderer.addClass(this.elementRef.nativeElement, 'is-valid');
      } else if (this.control.invalid) {
        this.renderer.addClass(this.elementRef.nativeElement, 'is-invalid');
        this.showErrorMessage();

      }
    }
  }

  showErrorMessage() {
    const errorMap: { [key: string]: string } = {
      required: '此字段不允许为空',
      minlength: '最小长度为6个字符',
      maxlength: '最大长度为20个字符',
      passwordNotMatch: '密码不相同',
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
