import {Component, forwardRef} from '@angular/core';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from "@angular/forms";

@Component({
  selector: 'app-review-state-select',
  templateUrl: './review-state-select.component.html',
  styleUrls: ['./review-state-select.component.css'],
  providers: [
    {provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => ReviewStateSelectComponent)}
  ]
})
export class ReviewStateSelectComponent implements ControlValueAccessor {
  myTaskStates = [
    {value: 0, description: '待领取'},
    {value: 1, description: '已领取'},
    {value: 2, description: '审核中'},
    {value: 3, description: '审核完成'},
  ]

  selectState = new FormControl<number>(null);

  registerOnChange(fn: (state: number) => void): void {
    this.selectState.valueChanges.subscribe((value) => {
      fn(value);
    })
  }

  registerOnTouched(fn: any): void {
  }

  writeValue(state: number): void {
    if (state === null) {
      return;
    }
    this.selectState.setValue(state);
  }
}

