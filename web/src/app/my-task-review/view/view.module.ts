import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewComponent } from './view.component';
import { SharePipeModule } from "../../../share/share-pipe.module";



@NgModule({
    declarations: [
        ViewComponent
    ],
    exports: [
        ViewComponent
    ],
    imports: [
        CommonModule,
        SharePipeModule
    ]
})
export class ViewModule { }
