import {Component, forwardRef} from '@angular/core';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from "@angular/forms";

@Component({
  selector: 'app-select-state',
  templateUrl: './select-state.component.html',
  styleUrls: ['./select-state.component.css'],
  providers: [
    {provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => SelectStateComponent)}
  ]
})
/**
 * 任务状态选择
 */
export class SelectStateComponent implements ControlValueAccessor {
  taskStates = [
    {state: 0, name: '整理中'},
    {state: 1, name: '待发布'},
    {state: 2, name: '已发布'},
    {state: 3, name: '已领取'},
    {state: 4, name: '标注中'},
    {state: 5, name: '待审核'},
    {state: 6, name: '审核中'},
    {state: 7, name: '已完成'},
    {state: 8, name: '已推送'},
    {state: 8, name: '已归档'},
  ];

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
