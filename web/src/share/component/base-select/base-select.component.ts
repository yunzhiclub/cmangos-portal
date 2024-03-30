import {Component, forwardRef} from '@angular/core';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from "@angular/forms";

@Component({
  selector: 'app-base-select',
  templateUrl: './base-select.component.html',
  styleUrls: ['./base-select.component.css'],
  providers: [
    {provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => BaseSelectComponent)}
  ]
})
export class BaseSelectComponent implements ControlValueAccessor {
  select = new FormControl<string>(null)

  registerOnChange(fn: any): void {
    this.select.valueChanges.subscribe((value) => {
      fn(value);
    })
  }

  registerOnTouched(fn: any): void {
  }

  writeValue(obj: any): void {
    this.select.setValue(obj);
  }
}
