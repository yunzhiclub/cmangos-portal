import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {SharePipeModule} from "../../../share/share-pipe.module";
import {ReviewAccountSelectComponent} from "./review-account-select.component";
import {NzSelectModule} from "ng-zorro-antd/select";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";

@NgModule({
  declarations: [
    ReviewAccountSelectComponent
  ],
  exports: [
    ReviewAccountSelectComponent
  ],
  imports: [
    CommonModule,
    SharePipeModule,
    NzSelectModule,
    FormsModule,
    ReactiveFormsModule,
  ]
})
export class ReviewAccountSelectModule { }
