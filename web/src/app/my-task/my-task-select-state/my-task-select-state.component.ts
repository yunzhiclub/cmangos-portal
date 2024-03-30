import {Component, forwardRef} from '@angular/core';
import {BaseSelectComponent} from "../../../share/component/base-select/base-select.component";
import {FormControl, NG_VALUE_ACCESSOR} from "@angular/forms";
import {MyTaskStates} from "../../../entity/my-task";

@Component({
  selector: 'app-my-task-select-state',
  templateUrl: './my-task-select-state.component.html',
  styleUrls: ['./my-task-select-state.component.css'],
  providers: [
    {provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => MyTaskSelectStateComponent)}
  ]
})
export class MyTaskSelectStateComponent extends BaseSelectComponent{
  myTaskStates = [{value: null, description: '全部'}].concat(Object.values(MyTaskStates));

  selectState = this.select;

  override registerOnChange(fn: (state: number) => void){
    super.registerOnChange(fn)
  }

  override writeValue(state: number) {
    super.writeValue(state);
  }

}
