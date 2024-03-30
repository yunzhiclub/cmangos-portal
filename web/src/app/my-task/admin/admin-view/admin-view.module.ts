import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AdminViewComponent} from './admin-view.component';
import {SharePipeModule} from '../../../../share/share-pipe.module';
import {MatTooltipModule} from '@angular/material/tooltip';

@NgModule({
  declarations: [AdminViewComponent],
  imports: [
    CommonModule,
    SharePipeModule,
    MatTooltipModule
  ],
  exports: [
    AdminViewComponent
  ]
})
export class AdminViewModule {
}
