import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {SharePipeModule} from "../../../share/share-pipe.module";
import {ReviewStateSelectComponent} from "./review-state-select.component";
import {NzSelectModule} from "ng-zorro-antd/select";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";

@NgModule({
  declarations: [
    ReviewStateSelectComponent
  ],
  exports: [
    ReviewStateSelectComponent
  ],
  imports: [
    CommonModule,
    SharePipeModule,
    NzSelectModule,
    FormsModule,
    ReactiveFormsModule,
  ]
})
export class ReviewStateSelectModule { }
